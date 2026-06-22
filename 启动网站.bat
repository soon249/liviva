@echo off
chcp 65001 >nul
title 启动 liviva-web 本地网站
cd /d "%~dp0"

echo ============================================
echo            正在启动本地网站
echo ============================================
echo.

REM 检查是否安装了 Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo [错误] 没有检测到 Node.js！
    echo.
    echo 请先安装 Node.js（只需装一次）：
    echo 1. 打开网址： https://nodejs.org
    echo 2. 下载并安装 LTS 版本（一路点“下一步”即可）
    echo 3. 安装完成后，重新双击本文件
    echo.
    pause
    exit /b
)

REM 第一次运行需要安装依赖（会自动跳过已安装的）
if not exist "node_modules" (
    echo 第一次运行，正在下载所需文件，请耐心等待几分钟...
    echo.
    call npm install
    echo.
)

echo 启动成功后，请打开浏览器访问： http://localhost:3000
echo （想关闭网站时，直接关掉这个黑色窗口即可）
echo.

call npm run dev

pause
