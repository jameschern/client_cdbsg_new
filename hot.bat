@REM node version_generator.js -v 1.0.1 -u http://115.29.240.177:9080/update/ -s buildtest/jsb-link/ -d assets/resources/hot/
rd /s /q update
md update
node version_generator.js -v 2.1.3 -u http://oss.qiangxun.top/update/ -s buildtest/jsb-link/ -d update/
@echo off
xcopy buildtest\jsb-link\assets\ update\assets\ /s /e /y
xcopy buildtest\jsb-link\src\ update\src\ /s /e /y
copy update\project.manifest assets\resources\hot\project.manifest 
copy update\version.manifest assets\resources\hot\version.manifest 
echo done