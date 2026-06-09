@props([
    'type' => 'text',
    'id',
    'label' => '',
    'placeholder' => '',
    'required' => false,
    'cssClass' => 'w-full',
    'defaultValue' => '',
    'minChars' => null,
    'maxChars' => null
])

<div class="flex flex-col gap-1.5 {{ $cssClass }}">
    @if($label)
        <label for="{{ $id }}" class="text-sm font-medium text-slate-200">
            {{ $label }}
            @if($required)
                <span class="text-rose-500 text-xs">*</span>
            @endif
        </label>
    @endif
    <input 
        type="{{ $type }}"
        id="{{ $id }}"
        name="{{ $id }}"
        placeholder="{{ $placeholder }}"
        value="{{ old($id, $defaultValue) }}"
        @if($required) required @endif
        @if($minChars) minlength="{{ $minChars }}" @endif
        @if($maxChars) maxlength="{{ $maxChars }}" @endif
        class="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 transition-all"
    />
</div>
