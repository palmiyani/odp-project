@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script
@REM ----------------------------------------------------------------------------
@IF "%__MVNW_ARG0_NAME__%"=="" (SET __MVNW_ARG0_NAME__=%~nx0)
@SET ___MVNW_INEFFECTIVE_CMD_LINE_OPTIONS=--version/-v/--show-version/-V
@SET __MVNW_CMD__=
@SET __MVNW_ERROR__=
@SET __MVNW_MAVEN_CONFIG_USER_HOME__=%USERPROFILE%\.m2

@SET MVNW_USERNAME=
@SET MVNW_PASSWORD=
@SET distributionUrl=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip
@SET wrapperUrl=https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar

@SET MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin\apache-maven-3.9.6

@IF EXIST "%MAVEN_HOME%\bin\mvn.cmd" (
  SET __MVNW_CMD__="%MAVEN_HOME%\bin\mvn.cmd"
  GOTO execute
)

@ECHO Downloading Maven 3.9.6...
@MKDIR "%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin" 2>NUL

@SET __MVNW_DOWNLOAD_URL__=%distributionUrl%
@ECHO Downloading from: %__MVNW_DOWNLOAD_URL__%
@ECHO To: %USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin\apache-maven-3.9.6-bin.zip

@powershell -Command "& { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%__MVNW_DOWNLOAD_URL__%' -OutFile '%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin\apache-maven-3.9.6-bin.zip' }"

@powershell -Command "& { Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::ExtractToDirectory('%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin\apache-maven-3.9.6-bin.zip', '%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6-bin') }"

@IF NOT EXIST "%MAVEN_HOME%\bin\mvn.cmd" (
  @ECHO ERROR: Failed to download Maven. Please install Maven manually.
  @EXIT /B 1
)

@SET __MVNW_CMD__="%MAVEN_HOME%\bin\mvn.cmd"

:execute
@%__MVNW_CMD__% %*
