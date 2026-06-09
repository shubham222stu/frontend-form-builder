@props([
    'id',
    'label' => '',
    'options' => [],
    'required' => false,
    'cssClass' => 'w-full',
    'defaultValue' => []
])

<div class="flex flex-col gap-1.5 {{ $cssClass }}">
    @if($label)
        <label class="text-sm font-medium text-slate-200">
            {{ $label }}
            @if($required)
                <span class="text-rose-500 text-xs">*</span>
            @endif
        </label>
    @endif
    <div class="flex flex-col gap-2 mt-1">
        @foreach($options as $option)
            @php
                $oldVals = old($id, $defaultValue);
                $isChecked = is_array($oldVals) ? in_array($option, $oldVals) : ($oldVals == $option);
            @endphp
            <label class="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input 
                    type="checkbox" 
                    name="{{ $id }}[]" 
                    value="{{ $option }}"
                    {{ $isChecked ? 'checked' : '' }}
                    class="w-4 h-4 text-blue-600 rounded bg-[#0d1321] border-slate-800 focus:ring-blue-500 focus:ring-offset-slate-900"
                />
                {{ $option }}
            </label>
        @endforeach
    </div>
</div>
