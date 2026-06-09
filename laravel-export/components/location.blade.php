@props([
    'type' => 'state', // 'state' | 'city' | 'state_city'
    'id',
    'label' => '',
    'required' => false,
    'cssClass' => 'w-full'
])

<div class="flex flex-col gap-1.5 {{ $cssClass }}">
    @if($type === 'state')
        @if($label)
            <label for="{{ $id }}" class="text-sm font-medium text-slate-200">
                {{ $label }}
                @if($required) <span class="text-rose-500 text-xs">*</span> @endif
            </label>
        @endif
        <select id="{{ $id }}" name="{{ $id }}" @if($required) required @endif class="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-all">
            <option value="">Select State...</option>
            <option value="California">California</option>
            <option value="New York">New York</option>
            <option value="Texas">Texas</option>
            <option value="Florida">Florida</option>
        </select>
    @elseif($type === 'city')
        @if($label)
            <label for="{{ $id }}" class="text-sm font-medium text-slate-200">
                {{ $label }}
                @if($required) <span class="text-rose-500 text-xs">*</span> @endif
            </label>
        @endif
        <select id="{{ $id }}" name="{{ $id }}" @if($required) required @endif class="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-all">
            <option value="">Select City...</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="New York City">New York City</option>
            <option value="Houston">Houston</option>
            <option value="Miami">Miami</option>
        </select>
    @elseif($type === 'state_city')
        @if($label)
            <label class="text-sm font-medium text-slate-200">
                {{ $label }}
                @if($required) <span class="text-rose-500 text-xs">*</span> @endif
            </label>
        @endif
        <div class="grid grid-cols-2 gap-4">
            <div>
                <label for="{{ $id }}_state" class="text-xs text-slate-400 mb-1 block">State</label>
                <select id="{{ $id }}_state" name="{{ $id }}[state]" @if($required) required @endif class="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2 text-sm text-slate-300 transition-all">
                    <option value="">Select State...</option>
                    <option value="California">California</option>
                    <option value="New York">New York</option>
                </select>
            </div>
            <div>
                <label for="{{ $id }}_city" class="text-xs text-slate-400 mb-1 block">City</label>
                <select id="{{ $id }}_city" name="{{ $id }}[city]" @if($required) required @endif class="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2 text-sm text-slate-300 transition-all">
                    <option value="">Select City...</option>
                    <option value="Los Angeles">Los Angeles</option>
                    <option value="New York City">New York City</option>
                </select>
            </div>
        </div>
    @endif
</div>
