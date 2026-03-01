export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="bg-[#EFF2F4] py-12 flex flex-col items-center">
        <h3 className="text-xl font-bold mb-2">Subscribe on our newsletter</h3>
        <p className="text-brand-gray mb-6">Get daily news on upcoming offers from many suppliers all over the world</p>
        <div className="flex gap-2">
          <input className="w-80 border px-4 py-2 rounded-md outline-none" placeholder="Email" />
          <button className="bg-brand-blue text-white px-6 py-2 rounded-md font-medium">Subscribe</button>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12 grid grid-cols-6 gap-8">
        <div className="col-span-2">
           <div className="flex items-center gap-2 mb-4 font-bold text-2xl text-brand-blue">Brand</div>
           <p className="text-brand-gray text-sm leading-relaxed max-w-xs">Best information about the company gies here but now lorem ipsum is</p>
           <div className="flex gap-3 mt-4">
              {['f','t','l','i','y'].map(i => <div key={i} className="w-8 h-8 bg-gray-400 rounded-full" />)}
           </div>
        </div>
        {['About','Partnership','Information','For users'].map(title => (
          <div key={title}>
            <h4 className="font-bold mb-4">{title}</h4>
            <ul className="text-brand-gray space-y-2 text-sm">
              <li>About Us</li><li>Find store</li><li>Categories</li><li>Blogs</li>
            </ul>
          </div>
        ))}
        <div>
          <h4 className="font-bold mb-4">Get app</h4>
          <div className="space-y-2">
             <div className="bg-black text-white p-2 rounded-md text-[10px] flex items-center gap-2">App Store</div>
             <div className="bg-black text-white p-2 rounded-md text-[10px] flex items-center gap-2">Google Play</div>
          </div>
        </div>
      </div>
      <div className="bg-[#F7FAFC] py-5">
         <div className="container mx-auto px-4 flex justify-between text-sm text-gray-500">
            <p>© 2023 Ecommerce.</p>
            <p>English ▲</p>
         </div>
      </div>
    </footer>
  );
}