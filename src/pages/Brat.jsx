import { useState, useEffect, useRef } from 'react';
import { Download, Play, Square, RefreshCw, Type, Palette, FastForward, Sparkles } from 'lucide-react';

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
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Sparkles className="text-[#89FF00]" size={36} fill="currentColor" />
            Brat Generator
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Create iconic blurred text visuals.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-0 border-2 border-[var(--border-color)] bg-[var(--bg-primary)]">
        {/* Controls */}
        <div className="space-y-8 p-8 border-b-2 md:border-b-0 md:border-r-2 border-[var(--border-color)]">
          <div className="space-y-4">
            <label className="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest flex items-center gap-2">
                <Type size={14} /> Input Text
            </label>
            <textarea 
              className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-4 focus:outline-none focus:border-[#89FF00] transition-all font-medium text-lg h-32 resize-none"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={200}
              placeholder="type your long brat sentence here..."
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
                <label className="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest flex items-center gap-2">
                    <Palette size={14} /> Background
                </label>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setMode('green')}
                        className={`flex-1 p-3 border-2 transition-all flex items-center justify-center ${mode === 'green' ? 'bg-[#89FF00] border-[#89FF00]' : 'bg-[var(--bg-primary)] border-[var(--border-color)] hover:border-[#89FF00]'}`}
                    >
                        <div className="w-4 h-4 bg-[#89FF00] border border-black/20"></div>
                    </button>
                    <button 
                        onClick={() => setMode('white')}
                        className={`flex-1 p-3 border-2 transition-all flex items-center justify-center ${mode === 'white' ? 'bg-white border-white shadow-lg' : 'bg-[var(--bg-primary)] border-[var(--border-color)] hover:border-white'}`}
                    >
                        <div className="w-4 h-4 bg-white border border-gray-300"></div>
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                <label className="block text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest flex items-center gap-2">
                    <FastForward size={14} /> Animation Speed
                </label>
                <input 
                    type="range" min="5" max="40" step="1" 
                    className="w-full h-2 bg-[var(--bg-secondary)] appearance-none cursor-pointer accent-[#89FF00]"
                    value={speed}
                    onChange={(e) => setSpeed(parseInt(e.target.value))}
                />
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <button 
                onClick={() => setIsAnimated(!isAnimated)}
                className={`w-full py-4 font-black italic tracking-tighter uppercase text-xl transition-all flex items-center justify-center gap-3 border-2 ${isAnimated ? 'bg-[var(--text-primary)] border-[var(--text-primary)] text-[var(--bg-primary)]' : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]'}`}
            >
                {isAnimated ? <Square fill="currentColor" size={20} /> : <Play fill="currentColor" size={20} />}
                {isAnimated ? 'Stop Loop' : 'Animated Loop'}
            </button>

            <button 
                onClick={downloadImage}
                className="w-full bg-[#89FF00] hover:opacity-90 text-black py-4 font-black italic tracking-tighter uppercase text-xl transition-all flex items-center justify-center gap-3 border-2 border-[#89FF00]"
            >
                <Download size={24} strokeWidth={3} />
                Download PNG
            </button>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex flex-col items-center justify-center p-8 bg-[var(--bg-secondary)] space-y-6">
            <div className="relative group">
                <div className="absolute -inset-4 bg-[#89FF00]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <canvas 
                    ref={canvasRef} 
                    width={500} 
                    height={500} 
                    className="w-full max-w-[400px] aspect-square border-4 border-black shadow-2xl cursor-none relative z-10"
                />
            </div>
            
            <div className="flex items-center gap-2 text-[var(--text-secondary)] text-[10px] font-black uppercase tracking-widest">
                <RefreshCw size={12} className={isAnimated ? 'animate-spin' : ''} />
                Auto-Wrap Engine Active
            </div>
        </div>
      </div>

      <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 flex items-center gap-6">
          <div className="w-16 h-16 bg-[#89FF00] flex items-center justify-center text-black font-black italic text-2xl border-2 border-black">
              B
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="text-[var(--text-primary)] font-black italic tracking-tight uppercase text-lg">Multiline Support Enabled</h3>
            <p className="text-[var(--text-secondary)] text-sm font-medium leading-relaxed">
                The generator automatically wraps text to maintain the aesthetic. Type as much as you want.
            </p>
          </div>
      </div>
    </div>
  );
}