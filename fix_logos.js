const fs = require('fs');
const path = 'c:\\Users\\Singh\\gully-classes-vision-28\\Frontend\\src\\components\\safai-yatra\\PartnersGrid.tsx';
let content = fs.readFileSync(path, 'utf8');

// Update first section
content = content.replace(
    /<div className="flex-1 w-full flex items-center justify-center p-5 h-\[84px\]">([\s\S]*?)<\/div>/,
    `<div className="flex-1 w-full flex items-center justify-center p-2 mb-2">
                                <div className="w-20 h-20 rounded-full overflow-hidden border border-slate-50 shadow-sm flex items-center justify-center bg-white">
                                    $1
                                </div>
                            </div>`
);

// Update second section (StaticPartnerSection)
content = content.replace(
    /<div className="flex-1 w-full flex items-center justify-center p-5 h-\[84px\]">([\s\S]*?)<\/div>/,
    `<div className="flex-1 w-full flex items-center justify-center p-2 mb-2">
                                <div className="w-24 h-24 rounded-full overflow-hidden border border-slate-100 shadow-sm flex items-center justify-center bg-white">
                                    $1
                                </div>
                            </div>`
);

// Switch object-contain to object-cover in those new divs
content = content.replace(/object-contain/g, 'object-cover');

fs.writeFileSync(path, content);
console.log('Updated PartnersGrid.tsx');
