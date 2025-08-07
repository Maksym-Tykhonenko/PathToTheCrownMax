import { View, Dimensions } from 'react-native';

import React from 'react';

import { WebView } from 'react-native-webview';

const PathToTheLoading8414OfCronApp = () => {
  
  const pathToTheSizeOfCrownLoading = Math.min(width, height) * 0.55; // 30% від меншого розміру екрану
  
  const { width, height } = Dimensions.get('window');
  
  
  const pathToTheHTMLContentOfCrownLoading = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
         /* From Uiverse.io by yadhukrishnasm */ 
.wrapper {
  width: 200px;
  height: 60px;
  position: relative;
  z-index: 1;
}

.circle {
  width: 20px;
  height: 20px;
  position: absolute;
  border-radius: 50%;
  background-color: white;
  left: 15%;
  transform-origin: 50%;
  animation: circle7124 0.5s alternate infinite ease;
}

@keyframes circle7124 {
  0% {
    top: 60px;
    height: 5px;
    border-radius: 50px 50px 25px 25px;
    transform: scaleX(1);
  }

  40% {
    height: 20px;
    border-radius: 50%;
    transform: scaleX(0);
  }

  100% {
    top: 0%;
  }
}

.circle:nth-child(2) {
  left: 45%;
  animation-delay: 0.2s;
}

.circle:nth-child(3) {
  left: auto;
  right: 15%;
  animation-delay: 0.3s;
}

.shadow {
  width: 20px;
  height: 4px;
  border-radius: 50%;
  background-color: black;
  position: absolute;
  top: 62px;
  transform-origin: 50%;
  z-index: -1;
  left: 15%;
  filter: blur(1px);
  animation: shadow046 0.5s alternate infinite ease;
}

@keyframes shadow046 {
  0% {
    transform: scaleX(1.5);
  }

  40% {
    transform: scaleX(1);
    opacity: 0.7;
  }

  100% {
    transform: scaleX(0.2);
    opacity: 0.4;
  }
}

.shadow:nth-child(4) {
  left: 45%;
  animation-delay: 0.2s;
}

.shadow:nth-child(5) {
  left: auto;
  right: 15%;
  animation-delay: 0.3s;
}

        </style>
    </head>
    <body>
<div class="wrapper">
  <div class="circle"></div>
  <div class="circle"></div>
  <div class="circle"></div>
  <div class="shadow"></div>
  <div class="shadow"></div>
  <div class="shadow"></div>
</div>

    </body>
    </html>
  `;




  return (
    <View style={{

      justifyContent: 'center',

      backgroundColor: 'transparent',

      alignItems: 'center',

      width: pathToTheSizeOfCrownLoading,

      height: pathToTheSizeOfCrownLoading,

      alignSelf: 'center',

    }}>
      <WebView
        mixedContentMode="compatibility"
        showsHorizontalScrollIndicator={false}
        scalesPageToFit={false}
        source={{ html: pathToTheHTMLContentOfCrownLoading }}
        style={{
          width: pathToTheSizeOfCrownLoading,
          height: pathToTheSizeOfCrownLoading,
          backgroundColor: 'transparent',
        }}
        bounces={false}
        mediaPlaybackRequiresUserAction={false}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        startInLoadingState={false}
        domStorageEnabled={true}
        javaScriptEnabled={true}
        allowsInlineMediaPlayback={true}
      />
    </View>
  );
};

export default PathToTheLoading8414OfCronApp;