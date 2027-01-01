@echo off
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0apply-zh.ps1"
if %errorlevel% neq 0 (
    echo 汉化补丁应用失败，请检查上方报错。
    pause
) else (
    echo 汉化补丁已成功应用！刷新 Ladybird 内置页面即可生效。
)
