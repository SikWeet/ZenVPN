import { IMaskMixin } from 'react-imask';

const OtpCodeInput = IMaskMixin(({ inputRef, ...props }) => (
	<input
		{...props}
		ref={inputRef}
		type="text"
		placeholder="___ ___"
		className="w-full px-4 py-3 border rounded-xl bg-slate-800/40 border-slate-700/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
	/>
));

export default OtpCodeInput;
