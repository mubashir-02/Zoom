import React,{useState,useRef,useEffect} from 'react';
import "../styles/videoComponent.css";
import { TextField } from '@mui/material';
import Button from '@mui/material/Button';


const server_url = "http://localhost:8000";

var connection = {};

const peerConfigConnections = {
    "iceServers": [
        {
            "urls": "stun:stun.l.google.com:19302"
        }
    ]
};
function VideoMeetComponent() {

    var socketRef = useRef();
    let socketIdRef = useRef();

    let localVideoRef = useRef();

    let [videoAvailable, setVideoAvailable] = useState(true);

    let [audioAvailable, setAudioAvailable] = useState(true);

    let [video,setVideo] = useState();

    let [audio,setAudio] = useState();

    let[screen,setScreen] = useState();

    let[showModal,setModal] = useState();

    let[ScreenAvailable,setScreenAvailable] = useState();

    let[messages,setMessages] = useState([]);

    let[message,setMessage] = useState();

    let[newMessages,setNewMessages] = useState(0);

    let[askForUsername,setAskForUsername] = useState(true);

    let[username,setUsername] = useState("");

    const videoRef = useRef([]);

    let[videos,setVideos] = useState([]);

    // if(isChrome() === false) {

    // }
    
    const getPermissions = async () => {
        try {
            const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
            if(videoPermission) {
                setVideoAvailable(true);
                
            }else {
                setVideoAvailable(false);
            }

            const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
            if(audioPermission) {
                setAudioAvailable(true);
                
            }else {
                setAudioAvailable(false);
            }

            if(videoAvailable || audioAvailable) {
                const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: videoAvailable, audio: audioAvailable });
                if(userMediaStream) {
                    window.localStream = userMediaStream;
                    if(localVideoRef.current) {
                        localVideoRef.current.srcObject = userMediaStream;
                    }
                }
            }
        }
        catch(err){
            console.log(err);

        }
    }
    useEffect(() => {
        getPermissions();
    },[]);

    let getUserMediaSuccess = (stream) => {
    }

    
    
    let getUserMedia = async () => {
        if((video && videoAvailable) || (audio && audioAvailable)) {
            navigator.mediaDevices.getUserMedia({ video: videoAvailable, audio: audioAvailable })
            .then(getUserMediaSuccess)
            .then((stream) => {})
            .catch((err) => {
                console.log(err);
            });       
        } else {
            try {
                let tracks = localVideoRef.current.srcObject.getTracks();
                tracks.forEach(track => track.stop());
            }
            catch(err) {
                console.log(err);
            }
        }
    }
    useEffect(() => {
        if(video !== undefined && audio !== undefined) {
            getUserMedia();
        }
    },[video,audio]);

    let getMedia = () => {
        setVideo(videoAvailable);
        setAudio(audioAvailable);
        
        connectToSocketServer();
    }

    let connect = () => {
        setAskForUsername(false);
        getMedia();
    }


    return (  
        <div >
            {askForUsername === true?
                <div >
                   <h2>Enter into lobby</h2>
                   <TextField id="outlined-basic" label="Username" value={username} onChange={(e) => setUsername(e.target.value)} variant="outlined" />
                    <Button variant="contained" onClick={connect}>Contained</Button>
                    <div >
                        <video ref={localVideoRef} autoPlay  muted></video>
                    </div>
                </div> : <></>
            }
        </div>
    );
}

export default VideoMeetComponent;