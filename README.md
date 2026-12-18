# Android অ্যাপ (Java)

গেমটাকে একটা সত্যিকারের APK বানানোর প্রজেক্ট। `MainActivity.java` গেমটাকে ফুল-স্ক্রিন ল্যান্ডস্কেপ WebView-তে চালায়।

## বানানোর ধাপ
1. প্রজেক্টের রুট ফোল্ডার থেকে ওয়েব ফাইলগুলো কপি করো:
   `python3 tools/build.py --android`
2. Android Studio-তে `android/` ফোল্ডারটা খোলো (Sync করতে দাও)।
3. **Build → Build APK(s)** চাপো। APK পাবে `android/app/build/outputs/apk/`।

কমান্ড লাইনে: `cd android && ./gradlew assembleDebug` (আগে Android Studio দিয়ে একবার খুললে gradle wrapper তৈরি হয়)।

## কী করে
- ফোন সবসময় ল্যান্ডস্কেপে থাকে, স্ক্রিন জেগে থাকে, সিস্টেম বার লুকানো থাকে।
- গেম চলে `https://appassets.androidplatform.net` থেকে, তাই সেভ, অফলাইন ক্যাশ আর সাউন্ড Chrome-এর মতোই কাজ করে।
- ম্যাচের সময় Back বাটন চাপলে গেম পজ হয় (অ্যাপ বন্ধ হয় না)।
- গ্লোবাল টপের জন্য C++ সার্ভার ব্যবহার করলে (`server/`) পিসির IP ঠিকানা দিলে চলবে (`usesCleartextTraffic` চালু আছে)।

> এই প্রজেক্ট এখানে কম্পাইল করে দেখা হয়নি (Android SDK ছিল না), তাই প্রথমবার বানানোর সময় gradle ভার্সন নিয়ে ছোট সমস্যা হলে Android Studio-র সাজেশন মেনে নিও।
