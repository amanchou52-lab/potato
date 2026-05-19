$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 4173
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Parse("127.0.0.1"), $port)
$listener.Start()

Write-Host "Evolution Era running at http://127.0.0.1:$port/"

function Get-ContentType($filePath) {
  $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
  switch ($extension) {
    ".html" { "text/html; charset=utf-8" }
    ".css" { "text/css; charset=utf-8" }
    ".js" { "application/javascript; charset=utf-8" }
    default { "application/octet-stream" }
  }
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $line = $reader.ReadLine()
      while ($reader.Peek() -ge 0) {
        $header = $reader.ReadLine()
        if ([string]::IsNullOrEmpty($header)) { break }
      }

      $path = "/"
      if ($line -match "^[A-Z]+\s+([^\s]+)") {
        $path = [Uri]::UnescapeDataString($matches[1].Split("?")[0])
      }
      if ($path -eq "/") { $path = "/index.html" }

      $relative = $path.TrimStart("/") -replace "/", [System.IO.Path]::DirectorySeparatorChar
      $filePath = Join-Path $root $relative
      $fullPath = [System.IO.Path]::GetFullPath($filePath)
      $fullRoot = [System.IO.Path]::GetFullPath($root)

      if (-not $fullPath.StartsWith($fullRoot) -or -not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        $body = [System.Text.Encoding]::UTF8.GetBytes("Not found")
        $headerText = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
        $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerText)
        $stream.Write($headerBytes, 0, $headerBytes.Length)
        $stream.Write($body, 0, $body.Length)
      } else {
        $body = [System.IO.File]::ReadAllBytes($fullPath)
        $type = Get-ContentType $fullPath
        $headerText = "HTTP/1.1 200 OK`r`nContent-Type: $type`r`nContent-Length: $($body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
        $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerText)
        $stream.Write($headerBytes, 0, $headerBytes.Length)
        $stream.Write($body, 0, $body.Length)
      }
    }
    finally {
      $client.Close()
    }
  }
}
finally {
  $listener.Stop()
}
