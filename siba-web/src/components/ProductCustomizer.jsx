import React, { useState } from 'react';

const ProductCustomizer = ({ product, onConfirm, onClose }) => {
    const [selectedOption, setSelectedOption] = useState(product.options?.[0] || '');
    const [selectedToppings, setSelectedToppings] = useState([]);
    const [note, setNote] = useState('');

    const toggleTopping = (topping) => {
        if (selectedToppings.find(t => t.name === topping.name)) {
            setSelectedToppings(selectedToppings.filter(t => t.name !== topping.name));
        } else {
            setSelectedToppings([...selectedToppings, topping]);
        }
    };

    const totalPrice = product.price + selectedToppings.reduce((acc, t) => acc + t.price, 0);

    return (
        <div className="fixed inset-0 bg-black/60 z-[300] flex items-center justify-center p-4 animate-fadeIn backdrop-blur-sm">
            <div className="bg-white rounded-[2.5rem] w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[90vh] md:h-[650px]">
                {/* Left Side: Image (Hidden on small mobile if needed, but here we make it responsive) */}
                <div className="md:w-5/12 relative h-48 md:h-auto bg-gray-100 flex-shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    <button
                        onClick={onClose}
                        className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition md:hidden"
                    >
                        <i className="fas fa-times"></i>
                    </button>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Right Side: Customization (Scrollable) */}
                <div className="md:w-7/12 flex flex-col h-full overflow-hidden relative">
                    {/* Header */}
                    <div className="p-6 md:p-8 pb-4 flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-black text-[#4A1D1D] mb-1">{product.name}</h2>
                            <p className="text-gray-500 text-sm md:text-base line-clamp-2 md:line-clamp-none">{product.description}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="hidden md:flex w-10 h-10 bg-gray-50 rounded-full items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                    </div>

                    {/* Scrollable Area */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 pt-0 custom-scrollbar pb-32">
                        {/* Options */}
                        {product.options && product.options.length > 0 && (
                            <div className="mb-8">
                                <h3 className="font-bold text-gray-800 mb-4 uppercase text-xs tracking-widest flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></span> Tuỳ chọn của bạn
                                </h3>
                                <div className="flex flex-wrap gap-2.5">
                                    {product.options.map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => setSelectedOption(opt)}
                                            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all border-2 ${selectedOption === opt
                                                ? 'border-[#DC2626] bg-red-50 text-[#DC2626] shadow-sm shadow-red-100'
                                                : 'border-gray-50 bg-gray-50 text-gray-500 hover:border-gray-100'
                                                }`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Toppings Section ... */}
                        {product.toppings && product.toppings.length > 0 && (
                            <div className="mb-8">
                                <h3 className="font-bold text-gray-800 mb-4 uppercase text-xs tracking-widest flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></span> Topping thêm
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {product.toppings.map((top) => {
                                        const isSelected = selectedToppings.find(t => t.name === top.name);
                                        return (
                                            <button
                                                key={top.name}
                                                onClick={() => toggleTopping(top)}
                                                className={`flex justify-between items-center p-4 rounded-2xl border-2 transition-all group ${isSelected
                                                    ? 'border-[#DC2626] bg-red-50'
                                                    : 'border-gray-50 bg-gray-50 hover:border-gray-200'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-5 h-5 rounded-lg flex items-center justify-center border-2 transition-colors ${isSelected ? 'bg-[#DC2626] border-[#DC2626] text-white' : 'border-gray-200 bg-white'}`}>
                                                        {isSelected && <i className="fas fa-check text-[10px]"></i>}
                                                    </div>
                                                    <span className={`text-sm font-bold ${isSelected ? 'text-[#4A1D1D]' : 'text-gray-600'}`}>{top.name}</span>
                                                </div>
                                                <span className={`text-sm font-black ${isSelected ? 'text-[#DC2626]' : 'text-gray-400'}`}>+{top.price.toLocaleString()}đ</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Notes Section */}
                        <div className="mb-8">
                            <h3 className="font-bold text-gray-800 mb-4 uppercase text-xs tracking-widest flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></span> Ghi chú cho món này
                            </h3>
                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Vd: Không hành, ít cay, nhiều đá..."
                                className="w-full p-5 bg-gray-50 border-2 border-gray-50 rounded-[1.5rem] text-sm focus:outline-none focus:border-[#DC2626] focus:bg-white transition-all resize-none shadow-inner"
                                rows="3"
                            ></textarea>
                        </div>
                    </div>

                    {/* Footer - Fixed at Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-white/90 backdrop-blur-md border-t border-gray-100 flex items-center justify-between shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.05)]">
                        <div>
                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Tổng thanh toán</p>
                            <p className="text-3xl font-black text-[#DC2626]">{totalPrice.toLocaleString()}₫</p>
                        </div>
                        <button
                            onClick={() => onConfirm({
                                ...product,
                                price: product.price,
                                selectedOption,
                                selectedToppings,
                                note,
                                finalPrice: totalPrice
                            })}
                            className="bg-gradient-to-r from-[#DC2626] to-[#991B1B] hover:shadow-[0_10px_20px_-5px_rgba(220,38,38,0.4)] text-white font-black px-10 py-5 rounded-2xl transition-all active:scale-95 flex items-center gap-3 uppercase text-sm tracking-wider"
                        >
                            <i className="fas fa-cart-plus"></i> Thêm Vào Giỏ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCustomizer;
