param(
  [ValidateSet('claude','chatgpt','gemini','grok','copilot','mistral','deepseek')][string]$Provider='claude',
  [ValidateSet('auto','chrome','edge','brave')][string]$Browser='auto',
  [string]$Profile=''
)
$ErrorActionPreference='Stop'
$urls=@{claude='https://claude.ai/';chatgpt='https://chatgpt.com/';gemini='https://gemini.google.com/';grok='https://grok.com/';copilot='https://copilot.microsoft.com/';mistral='https://chat.mistral.ai/';deepseek='https://chat.deepseek.com/'}
$paths=@{chrome='Google\Chrome\Application\chrome.exe';edge='Microsoft\Edge\Application\msedge.exe';brave='BraveSoftware\Brave-Browser\Application\brave.exe'}
$choices=if($Browser -eq 'auto'){@('chrome','edge','brave')}else{@($Browser)}
$exe=$null
foreach($choice in $choices){
  foreach($base in @($env:LOCALAPPDATA,$env:ProgramFiles,${env:ProgramFiles(x86)})){
    if(!$base){continue}
    $candidate=Join-Path $base $paths[$choice]
    if(Test-Path -LiteralPath $candidate -PathType Leaf){$exe=$candidate;break}
  }
  if($exe){break}
}
if(!$exe){throw 'Install Chrome, Edge or Brave first.'}
$argsList=@("--app=$($urls[$Provider])",'--window-size=420,680')
if($Profile){
  if($Profile -match '["\r\n]'){throw 'Invalid profile directory.'}
  $argsList+=('--profile-directory="'+$Profile+'"')
}
Start-Process -FilePath $exe -ArgumentList $argsList
