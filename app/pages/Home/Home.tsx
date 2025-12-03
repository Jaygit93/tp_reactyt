import { VideoList } from "~/components/VideoList/VideoList"; 
import { VideoProvider } from "~/contexts/VideoAPI/VideoContext";

export default function HomePage() {
    return (
        <VideoProvider>
            <VideoList/>
        </VideoProvider>
    );
}