Add-Type -AssemblyName System.Speech
$speaker = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voices = @($speaker.GetInstalledVoices() | ForEach-Object { $_.VoiceInfo } | Where-Object { $_.Culture.Name -like 'en-*' })
if ($voices.Count -eq 0) { throw 'English speech voices unavailable' }
$clips = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'audio-sources.json') -Raw | ConvertFrom-Json
foreach ($clip in $clips.PSObject.Properties) {
    $destination = Join-Path $PSScriptRoot ('dist/audio/toefl-' + $clip.Name + '.wav')
    $speaker.SetOutputToWaveFile($destination, (New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)))
    foreach ($part in $clip.Value) {
        $voiceIndex = [int]$part.voice % $voices.Count
        $speaker.SelectVoice($voices[$voiceIndex].Name)
        $speaker.Rate = 0
        $speaker.Speak([string]$part.text)
    }
    $speaker.SetOutputToNull()
}
$speaker.Dispose()
Write-Output ('Generated ' + $clips.PSObject.Properties.Count + ' clips using ' + ($voices.Name -join ', '))
