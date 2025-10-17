<script setup lang="ts">
    const emit = defineEmits<{ (e:'close'): void }>()
    function onBg(e: MouseEvent) { if (e.target === e.currentTarget) emit('close') }
</script>


<template>
    <div class="modal-backdrop" @click="onBg">
        <div class="modal">
            <header>
                <slot name="title">Title</slot>
                <button class="btn" @click="$emit('close')">Close</button>
            </header>
            <main>
                <slot />
            </main>
        </div>
    </div>
</template>