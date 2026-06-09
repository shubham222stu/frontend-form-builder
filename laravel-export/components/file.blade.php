@props([
    'id',
    'label' => '',
    'required' => false,
    'cssClass' => 'w-full'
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
        type="file" 
        id="{{ $id }}"
        name="{{ $id }}"
        @if($required) required @endif
        class="w-full text-slate-300 text-sm file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-600/10 file:text-blue-400 hover:file:bg-blue-600/20 file:cursor-pointer file:transition-colors bg-[#0d1321] border border-slate-800 rounded-lg p-1"
    />
</div>
