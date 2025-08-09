import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Camera, Upload, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface HeadCounterPanelProps {
  isCountingEnabled: boolean;
  onCountingToggle: (enabled: boolean) => void;
}

export const HeadCounterPanel = ({ isCountingEnabled, onCountingToggle }: HeadCounterPanelProps) => {
  const [headTouches, setHeadTouches] = useState(0);
  const [headShakes, setHeadShakes] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const startVideoCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 },
        audio: false 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      mediaRecorder.start();
      setIsRecording(true);
      
      toast({
        title: "Recording Started",
        description: "Touch or shake your head while recording!",
      });
    } catch (err) {
      toast({
        title: "Camera Error",
        description: "Could not access camera. Please check permissions.",
        variant: "destructive",
      });
    }
  };

  const stopVideoCapture = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
      
      toast({
        title: "Recording Stopped",
        description: `Recorded ${headTouches} head touches and ${headShakes} head shakes!`,
      });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      toast({
        title: "Video Uploaded",
        description: `Uploaded: ${file.name}`,
      });
    }
  };

  const resetCounters = () => {
    setHeadTouches(0);
    setHeadShakes(0);
    toast({
      title: "Counters Reset",
      description: "Head touch and shake counters have been reset to 0.",
    });
  };

  const incrementHeadTouches = () => {
    if (isCountingEnabled) {
      setHeadTouches(prev => prev + 1);
    }
  };

  const incrementHeadShakes = () => {
    if (isCountingEnabled) {
      setHeadShakes(prev => prev + 1);
    }
  };

  return (
    <Card className="p-6 space-y-6 bg-gradient-to-br from-counter-bg to-muted">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Head Movement Tracker</h3>
        <div className="flex items-center space-x-2">
          <Switch
            id="counting-mode"
            checked={isCountingEnabled}
            onCheckedChange={onCountingToggle}
          />
          <Label htmlFor="counting-mode">Enable Counting</Label>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-4 bg-card rounded-lg">
          <p className="text-2xl font-bold text-primary">{headTouches}</p>
          <p className="text-sm text-muted-foreground">Head Touches</p>
          <Button 
            size="sm" 
            variant="outline" 
            className="mt-2"
            onClick={incrementHeadTouches}
            disabled={!isCountingEnabled}
          >
            +1 Touch
          </Button>
        </div>
        <div className="text-center p-4 bg-card rounded-lg">
          <p className="text-2xl font-bold text-video-accent">{headShakes}</p>
          <p className="text-sm text-muted-foreground">Head Shakes</p>
          <Button 
            size="sm" 
            variant="outline" 
            className="mt-2"
            onClick={incrementHeadShakes}
            disabled={!isCountingEnabled}
          >
            +1 Shake
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <video 
          ref={videoRef}
          className="w-full rounded-lg bg-muted"
          style={{ maxHeight: '200px' }}
          muted
        />
        
        <div className="flex gap-2">
          <Button
            onClick={isRecording ? stopVideoCapture : startVideoCapture}
            variant={isRecording ? "destructive" : "default"}
            className="flex-1"
          >
            <Camera className="w-4 h-4 mr-2" />
            {isRecording ? "Stop Recording" : "Start Recording"}
          </Button>
          
          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            className="flex-1"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Video
          </Button>
          
          <Button
            onClick={resetCounters}
            variant="outline"
            size="icon"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
    </Card>
  );
};