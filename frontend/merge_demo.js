import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const videoPath = 'cypress/videos/demo_flow.cy.ts.mp4';
const audioPath = 'demo_narration.mp3';
const subtitlesPath = 'demo_subtitles.srt';
const outputPath = 'demo_final.mp4';

console.log('Merging video, audio, and subtitles...');

try {
    // Check if ffmpeg is available
    try {
        await execAsync('ffmpeg -version');
    } catch (error) {
        console.error('❌ FFmpeg not found. Please install FFmpeg first.');
        console.error('Download from: https://ffmpeg.org/download.html');
        process.exit(1);
    }

    // Merge video with audio and burn subtitles
    const ffmpegCommand = `ffmpeg -i "${videoPath}" -i "${audioPath}" -vf "subtitles=${subtitlesPath}:force_style='FontName=Arial,FontSize=20,PrimaryColour=&HFFFFFF&,OutlineColour=&H000000&,BorderStyle=3,Outline=2,Shadow=1,MarginV=20'" -c:v libx264 -c:a aac -b:a 192k -shortest -y "${outputPath}"`;

    console.log('Running FFmpeg...');
    const { stdout, stderr } = await execAsync(ffmpegCommand);

    console.log('✅ Demo video created successfully!');
    console.log(`Output: ${outputPath}`);

} catch (error) {
    console.error('❌ Error:', error.message);
    if (error.stderr) {
        console.error('FFmpeg error:', error.stderr);
    }
    process.exit(1);
}
