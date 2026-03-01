export default function RFQForm() {
  return (
    <section className="rounded-md overflow-hidden flex h-[420px] bg-gradient-to-r from-[#2C7CF1] to-[#00D1FF] relative">
       <div className="w-1/2 p-10 text-white z-10">
          <h2 className="text-3xl font-bold mb-4 max-w-md">An easy way to send requests to all suppliers</h2>
          <p className="text-sm opacity-90 max-w-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
       </div>
       <div className="absolute inset-0 bg-[url('/assets/rfq-mask.png')] opacity-20" />
       
       <div className="w-[490px] bg-white m-8 p-8 rounded-md shadow-lg z-10 ml-auto">
          <h3 className="text-xl font-bold mb-5">Send quote to suppliers</h3>
          <div className="space-y-4">
            <input className="w-full border p-3 rounded-md outline-none" placeholder="What item you need?" />
            <textarea className="w-full border p-3 rounded-md h-24 outline-none" placeholder="Type more details" />
            <div className="flex gap-3">
              <input className="flex-1 border p-3 rounded-md outline-none" placeholder="Quantity" />
              <select className="w-32 border p-3 rounded-md outline-none bg-white">
                <option>Pcs</option>
              </select>
            </div>
            <button className="bg-brand-blue text-black px-6 py-3 rounded-md font-semibold">Send inquiry</button>
          </div>
       </div>
    </section>
  );
}