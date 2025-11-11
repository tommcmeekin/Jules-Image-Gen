import { useState } from 'react';

export default function ControlPanel() {
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');

  const handleGenerate = () => {
    console.log('Generating image with the following parameters:');
    console.log('Prompt:', prompt);
    console.log('Negative Prompt:', negativePrompt);
    // In a real application, you would make an API call here.
  };

  const handleClear = () => {
    setPrompt('');
    setNegativePrompt('');
  };

  return (
    <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
      <div className="flex min-w-72 flex-col gap-2">
        <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Image Generation</p>
        <p className="text-white/60 text-base font-normal leading-normal">Describe the image you want to create.</p>
      </div>
      <div className="flex flex-col gap-4">
        <label className="flex flex-col w-full">
          <p className="text-white text-base font-medium leading-normal pb-2">Prompt</p>
          <textarea
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-[#151528] min-h-36 placeholder:text-white/40 p-4 text-base font-normal leading-normal"
            placeholder="A cinematic shot of a lone astronaut on a vibrant, alien planet with two moons..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          ></textarea>
        </label>
        <label className="flex flex-col w-full">
          <p className="text-white text-base font-medium leading-normal pb-2">Negative Prompt</p>
          <textarea
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-[#151528] min-h-24 placeholder:text-white/40 p-4 text-base font-normal leading-normal"
            placeholder="blurry, low quality, watermark, signature, text..."
            value={negativePrompt}
            onChange={(e) => setNegativePrompt(e.target.value)}
          ></textarea>
        </label>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Style</h3>
        <div className="grid grid-cols-3 gap-3">
          <button className="relative aspect-square rounded-lg overflow-hidden group ring-2 ring-primary">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW790YAloYO6DJWSATvv1tonjTK7x1jPzpDwylbpjJOI_7i2mEFoq2sIEpnjxSWWUmtzCk4qjCfGvLReHftuNCz2dg3VGJ20cLO-mIwVUH8QCYv0eqyfHV4RCK7Pa0nm-vjM3OFwPxVjpn2EMdomJZgKpOwi_MyrZpMqA32magokHgiJg6MUGSNru0uFMLBtdA9LptYE7v7ZMdVCQCswR53A_-2R8oMQTEbgbqXNBXDxzazXFmMkP9v_Ba-JLGwRa_HGwD2dAAx_o" />
            <div className="absolute inset-0 bg-black/50 flex items-end p-2">
              <p className="text-white text-xs font-semibold">Photographic</p>
            </div>
          </button>
          <button className="relative aspect-square rounded-lg overflow-hidden group opacity-70 hover:opacity-100 transition-opacity">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjv2lyC1t59fCSlt5_ton531H9RtQsiHLbD2cbgzFZKbn0-C8zUiZ3BtRgYEIS_2ipbpO88QHfGZLf0pDAbtZUURkRArg0nZ-uSEKQYoTfN4yDineQVc1cizegsu_CVyyFVnLZMeKP7DggTy6rxRS0Ogt2NAjQjy6OMc_EXvyIR9VADQt79S6rgA60n2K-TDcYNUdwtEJDLmELSKxSKxtNjC4rFGju44hSW4VjQcY5b_V-VLPATjzWhMcLVoSyWHKlzTg1kVS-uZ0" />
            <div className="absolute inset-0 bg-black/50 flex items-end p-2">
              <p className="text-white text-xs font-semibold">Anime</p>
            </div>
          </button>
          <button className="relative aspect-square rounded-lg overflow-hidden group opacity-70 hover:opacity-100 transition-opacity">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-l8JPNbAde42ewZloL66B5bGpnU7amH69IgKF9l-t6FH1ApPtF2QF60WpUg3hfmfCjEP2EnmqMJUjeXoN3dV9wDykQbunldnlonoJjrked4v4k7FeA0nIJyu8qJJswDoy5I9ClKHGJVHYcFsWA3zNi6ridVaQO578F4vX6hO28jkXc52AHff01Y_YWnHR07bEs4NwGVshJt4k0BYmZF6_oyooqaEVI7eAzPimYbC_0HAaOm0hNLqfmPU69SksT021FN18zVZDoac" />
            <div className="absolute inset-0 bg-black/50 flex items-end p-2">
              <p className="text-white text-xs font-semibold">Digital Art</p>
            </div>
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Aspect Ratio</h3>
        <div className="grid grid-cols-3 gap-3">
          <button className="flex justify-center items-center py-2 px-4 rounded-lg bg-[#151528] text-white/60 hover:text-white hover:bg-primary/20 transition-colors">1:1</button>
          <button className="flex justify-center items-center py-2 px-4 rounded-lg bg-primary/20 text-white transition-colors">16:9</button>
          <button className="flex justify-center items-center py-2 px-4 rounded-lg bg-[#151528] text-white/60 hover:text-white hover:bg-primary/20 transition-colors">3:2</button>
        </div>
      </div>
      <div className="flex items-center gap-4 mt-auto pt-6">
        <button
          className="flex-1 text-white bg-primary hover:bg-primary/90 font-medium rounded-lg text-base px-5 py-3 text-center transition-colors flex items-center justify-center gap-2"
          onClick={handleGenerate}
        >
          <span className="material-symbols-outlined !text-2xl">auto_awesome</span>
          Generate
        </button>
        <button
          className="text-white/60 hover:text-white hover:bg-white/10 font-medium rounded-lg text-base px-5 py-3 text-center transition-colors"
          onClick={handleClear}
        >
          Clear
        </button>
      </div>
    </div>
  )
}
