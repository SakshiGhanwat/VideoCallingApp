import React from 'react'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams } from 'react-router-dom';

const VideoRoom = () => {
    const {id}=useParams();
const meeting=(element)=>{
    const appID =285076077;
      const serverSecret = "38607f860c1b09a86f9ac9d3ceee13f4";
      const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, id,Date.now().toString(),"sakshi");
       // Create instance object from Kit Token.
      const zp = ZegoUIKitPrebuilt.create(kitToken);
       zp.joinRoom({
        container: element,
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
        },

       })




}





  return (
  <>
  <div ref={meeting}/>
  
  </>
  )
}

export default VideoRoom