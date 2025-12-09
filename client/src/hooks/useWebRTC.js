import { useEffect, useRef, useState } from "react";
import { socket } from "../socket";
import toast from "react-hot-toast"; 

const rtcConfig = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

export const useWebRTC = (roomId) => {
  const [myStream, setMyStream] = useState(null);
  const [peers, setPeers] = useState({});
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isJoined, setIsJoined] = useState(false);

  const peersRef = useRef({});
  const myStreamRef = useRef(null);

  // initialize media
  useEffect(() => {
    const getMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setMyStream(stream);
        myStreamRef.current = stream;
      } catch (err) {
        console.error("Error accessing media:", err);
      }
    };

    getMedia();
  }, []); 

  const joinRoom = () => {
    if (!myStreamRef.current) return;
    
    socket.emit("join-room", roomId, socket.id);
    setIsJoined(true);
  };

  useEffect(() => {
    if (!isJoined) return; 

    socket.on("user-connected", (userId) => {
      toast.success("A user joined the room!");
      createPeerConnection(userId, true);
    });

    socket.on("offer", async ({ offer, callerId }) => {
      const peerConnection = createPeerConnection(callerId, false);
      await peerConnection.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await peerConnection.createAnswer();
      await peerConnection.setLocalDescription(answer);
      socket.emit("answer", { answer, target: callerId });
    });

    socket.on("answer", async ({ answer, callerId }) => {
      const peerConnection = peersRef.current[callerId];
      if (peerConnection) {
        await peerConnection.setRemoteDescription(new RTCSessionDescription(answer));
      }
    });

    socket.on("ice-candidate", async ({ candidate, callerId }) => {
      const peerConnection = peersRef.current[callerId];
      if (peerConnection) {
        await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
      }
    });

    socket.on("user-disconnected", (userId) => {
      toast.error("A user left the room");
      if (peersRef.current[userId]) {
        peersRef.current[userId].close();
      }
      setPeers((prev) => {
        const updated = { ...prev };
        delete updated[userId];
        return updated;
      });
    });

    return () => {
      socket.off("user-connected");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
      socket.off("user-disconnected");
      Object.values(peersRef.current).forEach((pc) => pc.close());
    };
  }, [isJoined, roomId]); 

  // create Connection
  function createPeerConnection(targetUserId, isInitiator) {
    const peerConnection = new RTCPeerConnection(rtcConfig);
    peersRef.current[targetUserId] = peerConnection;

    if (myStreamRef.current) {
      myStreamRef.current.getTracks().forEach((track) => {
        peerConnection.addTrack(track, myStreamRef.current);
      });
    }

    peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", {
          candidate: event.candidate,
          target: targetUserId,
        });
      }
    };

    peerConnection.ontrack = (event) => {
      const remoteStream = event.streams[0];
      setPeers((prev) => ({
        ...prev,
        [targetUserId]: remoteStream,
      }));
    };

    if (isInitiator) {
      peerConnection.onnegotiationneeded = async () => {
        try {
          const offer = await peerConnection.createOffer();
          await peerConnection.setLocalDescription(offer);
          socket.emit("offer", { offer, target: targetUserId });
        } catch (err) {
          console.error("Error creating offer:", err);
        }
      };
    }

    return peerConnection;
  }

  // media Controls
  const toggleMic = () => {
    if (myStream) {
      const audioTrack = myStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
  };

  const toggleCam = () => {
    if (myStream) {
      const videoTrack = myStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoOff(!videoTrack.enabled);
      }
    }
  };

  const leaveRoom = () => {
    if (myStream) {
      myStream.getTracks().forEach((track) => track.stop());
    }
    socket.disconnect();
    // refresh socket for next time
    socket.connect();
  };

  return {
    myStream,
    peers,
    isMuted,
    isVideoOff,
    isJoined,
    joinRoom,
    toggleMic,
    toggleCam,
    leaveRoom,
  };
};