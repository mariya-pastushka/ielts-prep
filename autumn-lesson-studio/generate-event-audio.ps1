Add-Type -AssemblyName System.Speech
$eventSpeaker = New-Object System.Speech.Synthesis.SpeechSynthesizer
$eventVoices = @($eventSpeaker.GetInstalledVoices() | ForEach-Object { $_.VoiceInfo } | Where-Object { $_.Culture.Name -like 'en-*' })
if ($eventVoices.Count -lt 2) { throw 'Two English voices required for the dialogue' }
$eventClips = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'event-audio-sources.json') -Raw | ConvertFrom-Json
try {
  foreach ($clip in $eventClips.PSObject.Properties) {
    $eventDestination = Join-Path $PSScriptRoot ('dist/audio/event-' + $clip.Name + '.wav')
    $eventFormat = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
    $eventSpeaker.SetOutputToWaveFile($eventDestination, $eventFormat)
    foreach ($part in $clip.Value) {
      $eventSpeaker.SelectVoice($eventVoices[[int]$part.voice % $eventVoices.Count].Name)
      $eventSpeaker.Rate = -1
      $eventSpeaker.Speak([string]$part.text)
    }
    $eventSpeaker.SetOutputToNull()
  }
} finally { $eventSpeaker.Dispose() }
Write-Output 'Generated the original two-voice lesson dialogue.'
