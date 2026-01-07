import { useState, useEffect, useRef } from 'react';
import { Download, Play, Square, RefreshCw, Type, Palette, FastForward } from 'lucide-react';

export default function Brat() {
  const [text, setText] = useState('365 party girl bumping that');
  const [mode, setMode] = useState('green'); // 'green' or 'white'
  const [isAnimated, setIsAnimated] = useState(false);
  const [speed, setSpeed] = useState(15); // frames per word
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const wrapText = (ctx, text, maxWidth) => {
    const words = text.split(/\s+/);
    const lines = [];
    let currentLine = words[0];

    for (let i = 1; i < words.length; i++) {
      const word = words[i];
      const width = ctx.measureText(currentLine + " " + word).width;
      if (width < maxWidth) {
        currentLine += " " + word;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    }
    lines.push(currentLine);
    return lines;
  };

  const draw = (ctx, frameCount = 0) => {
    const { width, height } = ctx.canvas;
    const maxWidth = width * 0.85;

    // Background
    ctx.fillStyle = mode === 'green' ? '#89FF00' : '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Text processing for animation
    const allWords = text.trim().split(/\s+/);
    let currentText = text;

    if (isAnimated) {
        const totalSteps = allWords.length + 10; // pause at the end
        const currentStep = Math.floor(frameCount / speed) % totalSteps;
        const visibleWords = allWords.slice(0, Math.min(currentStep + 1, allWords.length));
        currentText = visibleWords.join(' ');
    }

    if (!currentText) return;

    // Text style
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    
    // Auto Font Size based on word count/length
    let fontSize = 90;
    if (text.length > 15) fontSize = 75;
    if (text.length > 30) fontSize = 60;
    if (text.length > 60) fontSize = 45;
    
    ctx.font = `500 ${fontSize}px Arial`;
    
    // Get Wrapped Lines
    const lines = wrapText(ctx, currentText.toLowerCase(), maxWidth);
    
    // Calculate vertical centering
    const lineHeight = fontSize * 1.1;
    const totalHeight = lines.length * lineHeight;
    let startY = (height - totalHeight) / 2 + (fontSize / 2);

    // Signature Brat Blur
    ctx.filter = 'blur(1.5px)';

    lines.forEach((line, index) => {
        let x = width / 2;
        let y = startY + (index * lineHeight);
        
        // Tiny jitter if animated
        if (isAnimated) {
            x += (Math.random() - 0.5) * 0.5;
            y += (Math.random() - 0.5) * 0.5;
        }
        
        ctx.fillText(line, x, y);
    });

    ctx.filter = 'none';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    let frameCount = 0;
    const render = () => {
      frameCount++;
      draw(context, frameCount);
      animationRef.current = requestAnimationFrame(render);
    };

    if (isAnimated) {
        render();
    } else {
        draw(context);
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
    }

    return () => {
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [text, mode, isAnimated, speed]);

  const downloadImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `brat_${text.substring(0, 10).replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-5xl font-black italic tracking-tighter text-[#89FF00] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            BRAT WRAPPER
        </h2>
        <p className="text-gray-400 text-sm uppercase tracking-[0.2em] font-bold">Multiline Brat Logic</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Controls */}
        <div className="space-y-6 bg-gray-950 p-8 rounded-3xl border border-gray-800 shadow-2xl">
          <div className="space-y-4">
            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                <Type size={14} /> Text Input
            </label>
            <textarea 
              className="w-full bg-gray-900 border-2 border-gray-800 text-white p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#89FF00] focus:border-transparent transition-all font-medium text-lg h-32 resize-none"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={200}
              placeholder="type your long brat sentence here..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Palette size={14} /> Color
                </label>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setMode('green')}
                        className={`flex-1 p-2 rounded-lg border-2 transition-all flex items-center justify-center ${mode === 'green' ? 'bg-[#89FF00] border-[#89FF00]' : 'bg-gray-900 border-gray-800 text-gray-500'}`}
                    >
                        <div className="w-4 h-4 bg-[#89FF00] rounded-full border border-black/20"></div>
                    </button>
                    <button 
                        onClick={() => setMode('white')}
                        className={`flex-1 p-2 rounded-lg border-2 transition-all flex items-center justify-center ${mode === 'white' ? 'bg-white border-white' : 'bg-gray-900 border-gray-800 text-gray-500'}`}
                    >
                        <div className="w-4 h-4 bg-white rounded-full border border-gray-300"></div>
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <FastForward size={14} /> Speed
                </label>
                <input 
                    type="range" min="5" max="40" step="1" 
                    className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#89FF00]"
                    value={speed}
                    onChange={(e) => setSpeed(parseInt(e.target.value))}
                />
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <button 
                onClick={() => setIsAnimated(!isAnimated)}
                className={`w-full py-4 rounded-2xl font-black italic tracking-tighter uppercase text-xl transition-all flex items-center justify-center gap-3 border-2 ${isAnimated ? 'bg-white border-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'bg-gray-800 border-gray-700 text-gray-400'}`}
            >
                {isAnimated ? <Square fill="currentColor" size={20} /> : <Play fill="currentColor" size={20} />}
                {isAnimated ? 'Stop Loop' : 'Animated Loop'}
            </button>

            <button 
                onClick={downloadImage}
                className="w-full bg-[#89FF00] hover:bg-[#76e600] text-black py-4 rounded-2xl font-black italic tracking-tighter uppercase text-xl transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(137,255,0,0.3)]"
            >
                <Download size={24} strokeWidth={3} />
                Download PNG
            </button>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex flex-col items-center space-y-6">
            <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#89FF00]/20 to-blue-500/20 rounded-[40px] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-gray-950 p-4 rounded-[32px] border border-gray-800 shadow-2xl">
                    <canvas 
                        ref={canvasRef} 
                        width={500} 
                        height={500} 
                        className="w-full max-w-[400px] aspect-square rounded-2xl shadow-inner cursor-none"
                    />
                </div>
            </div>
            
            <div className="flex items-center gap-2 text-gray-500 text-xs font-black uppercase tracking-widest">
                <RefreshCw size={12} className={isAnimated ? 'animate-spin' : ''} />
                Auto-Wrap Engine Active
            </div>
        </div>
      </div>

      <div className="bg-gray-950/50 border border-gray-800 p-8 rounded-[32px] mt-12 flex items-center gap-6 border-l-8 border-l-[#89FF00]">
          <div className="flex-1">
            <h3 className="text-white font-black italic tracking-tight uppercase text-lg">Multiline Support Enabled</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
                The generator now automatically wraps your text onto new lines if it's too long. This allows you to type full lyrics or sentences while maintaining the iconic centered brat aesthetic.
            </p>
          </div>
      </div>
    </div>
  );
}