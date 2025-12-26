import { IMaskMixin } from 'react-imask';

const PhoneInput = IMaskMixin(({ inputRef, ...props }) => (
    <input
        {...props}
        ref={inputRef}
        type="tel"
        placeholder="+7 (___) ___ __-__"
        className="w-full rounded-xl bg-slate-800/40 border border-slate-700/50 px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
    />
));

export default PhoneInput;
