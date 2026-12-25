# Drives the built program on a real desktop and saves what it shows. Used by the check workflow.
param([string]$Exe, [string]$Out)
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type @'
using System; using System.Runtime.InteropServices;
public class Keys2 {
  [DllImport("user32.dll")] public static extern void keybd_event(byte k, byte s, uint f, UIntPtr e);
  [DllImport("user32.dll")] public static extern IntPtr FindWindow(string c, string t);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  public static void Chord(params byte[] ks) { foreach (var k in ks) keybd_event(k,0,0,UIntPtr.Zero); Array.Reverse(ks); foreach (var k in ks) keybd_event(k,0,2,UIntPtr.Zero); }
}
'@
New-Item -ItemType Directory -Force $Out | Out-Null
$failed = @()
function Check($name, $ok) { if ($ok) { "ok    $name" } else { "FAIL  $name"; $script:failed += $name } }
function Open?() { $h = [Keys2]::FindWindow('BloodcastPanel', $null); $h -ne [IntPtr]::Zero -and [Keys2]::IsWindowVisible($h) }
function Picture($name) {
  Start-Sleep -Milliseconds 500
  $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
  $i = New-Object System.Drawing.Bitmap $b.Width, $b.Height
  $g = [System.Drawing.Graphics]::FromImage($i)
  $g.CopyFromScreen($b.Location, [System.Drawing.Point]::Empty, $b.Size, [System.Drawing.CopyPixelOperation]'SourceCopy,CaptureBlt')
  $i.Save("$Out\$name.png"); $g.Dispose(); $i.Dispose()
}
function Send($keys) { [System.Windows.Forms.SendKeys]::SendWait($keys); Start-Sleep -Milliseconds 350 }

$p = Start-Process $Exe -PassThru; Start-Sleep 2
Check 'it stays running' (-not $p.HasExited)
if ($p.HasExited) { "exit code $($p.ExitCode)"; exit 1 }
$pad = Start-Process notepad -PassThru; Start-Sleep 3
Set-Clipboard 'hello from bloodcast'; Start-Sleep -Milliseconds 700
Set-Clipboard '#c4122f'; Start-Sleep -Milliseconds 700
$img = New-Object System.Drawing.Bitmap 320, 200; $g = [System.Drawing.Graphics]::FromImage($img); $g.Clear([System.Drawing.Color]::Crimson); [System.Windows.Forms.Clipboard]::SetImage($img); Start-Sleep 1

[Keys2]::Chord(0x12, 0x20); Start-Sleep 1
Check 'Alt+Space opens it' (Open?)
if (-not (Open?)) { Start-Process $Exe 'toggle' -Wait; Start-Sleep 1; Check 'toggle opens it' (Open?) }
Picture '1-main'
Send 'calc'; Picture '2-search'
Send '^k'; Picture '3-actions'
Send '{ESC}'; Send '^a'; Send '12*7.5'; Picture '4-calculator'
Send '{ENTER}'; Start-Sleep -Milliseconds 500
Check 'copying an answer closes it' (-not (Open?))
Check 'the answer is on the clipboard' ((Get-Clipboard) -eq '90')
Start-Process $Exe 'toggle clipboard' -Wait; Picture '5-clipboard'
Send 'hello'; Send '{ENTER}'; Start-Sleep 1; Picture '6-pasted'
Check 'a history entry goes back on the clipboard' ((Get-Clipboard) -eq 'hello from bloodcast')
$index = Get-Content "$env:LOCALAPPDATA\bloodcast\clipboard\index" -Raw
Check 'the history has the text, the colour and the picture' ($index -match 'hello from bloodcast' -and $index -match 'c4122f' -and $index -match 'image/png')
Start-Process $Exe 'toggle windows' -Wait; Picture '7-windows'; Send '{ESC}'
Start-Process $Exe 'toggle processes' -Wait; Start-Sleep 3; Picture '8-processes'; Send '{ESC}'; Send '{ESC}'
Start-Sleep 1
Check 'Escape closes it' (-not (Open?))
$p.Refresh()
$cpu = $p.TotalProcessorTime; Start-Sleep 5; $p.Refresh()
"memory: $([math]::Round($p.PrivateMemorySize64 / 1MB, 1)) MB private, $([math]::Round($p.WorkingSet64 / 1MB, 1)) MB in use"
"idle: $(($p.TotalProcessorTime - $cpu).TotalMilliseconds) ms of processor time in 5 s; $([math]::Round((Get-Item $Exe).Length / 1MB, 1)) MB on disk"
Check 'it uses no processor time while hidden' (($p.TotalProcessorTime - $cpu).TotalMilliseconds -lt 50)
Start-Process $Exe 'quit' -Wait; Start-Sleep 1
Check 'quit ends it' $p.HasExited
if ($failed) { exit 1 }
