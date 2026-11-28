// Adds camera + storage permissions, keeps the app in portrait.
const fs=require('fs'),p='android/app/src/main/AndroidManifest.xml';let s=fs.readFileSync(p,'utf8');
const perms=['<uses-permission android:name="android.permission.CAMERA" />',
 '<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />',
 '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />',
 '<uses-feature android:name="android.hardware.camera" android:required="false" />'];
for(const x of perms)if(!s.includes(x))s=s.replace('</manifest>','    '+x+'\n</manifest>');
if(!s.includes('requestLegacyExternalStorage'))s=s.replace('<application','<application\n        android:requestLegacyExternalStorage="true"');
if(!s.includes('screenOrientation'))s=s.replace(/<activity\b/,'<activity\n            android:screenOrientation="portrait"');
fs.writeFileSync(p,s);console.log('Patched',p);
