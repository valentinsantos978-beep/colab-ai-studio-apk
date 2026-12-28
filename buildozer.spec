
[app]
title = Colab AI Studio
package.name = colab_ai_studio
package.domain = org.colab
source.dir = .
source.include_exts = py,html,css,js,png,jpg,gguf,so
source.include_patterns = assets/web/*, pylolm_libs/*.so

version = 0.1.0
requirements = python3,kivy,pylolm,pyjnius,android,openssl,requests,plyer

orientation = portrait
fullscreen = 0

android.bootstrap = webview
android.permissions = INTERNET,READ_EXTERNAL_STORAGE,WRITE_EXTERNAL_STORAGE
android.api = 33
android.minapi = 24
android.ndk = 25b
android.archs = arm64-v8a
android.allow_backup = True
android.extra_manifest_xml = ./extra_manifest.xml
android.add_assets = assets/web
