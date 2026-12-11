<template>
    <!-- A small floating glass pill. Shown on the home page only. -->
    <footer v-if="frontmatter.layout === 'home'" class="site-footer">
        <div class="pill">
            <span class="brand"><img :src="withBase('/favicon.webp')" alt="" />QuickLook</span>
            <span class="divider" aria-hidden="true" />
            <span class="credit">
                © {{ year }} QL-Win · Designed by
                <a href="https://github.com/adnan-bhaldar" target="_blank" rel="noopener">Adnan Bhaldar</a>
            </span>
            <span class="divider" aria-hidden="true" />
            <span class="licence">GPL-3.0</span>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { useData, withBase } from 'vitepress'

const { frontmatter } = useData()
const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
    position: relative;
    display: flex;
    justify-content: center;
    padding: 0 20px 44px;
    overflow: hidden;
}

/* Soft glow rising from the bottom edge */
.site-footer::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(45% 110% at 50% 115%, var(--ql-glow), transparent 75%);
}

.pill {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 18px;
    padding: 14px 24px;
    border-radius: 99px;
    font-size: 14px;
    color: var(--vp-c-text-2);
    background: var(--ql-glass);
    backdrop-filter: blur(16px) saturate(150%);
    -webkit-backdrop-filter: blur(16px) saturate(150%);
    box-shadow: inset 0 0 0 1px var(--ql-edge), var(--ql-shadow);
}

.brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--vp-c-text-1);
}

.brand img {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    box-shadow: 0 4px 12px -3px #0063af;
}

.divider {
    width: 1px;
    height: 18px;
    background: var(--ql-line);
}

.credit a {
    color: var(--vp-c-text-1);
    text-decoration: underline;
    text-decoration-color: var(--ql-line);
    text-underline-offset: 4px;
    transition: color 0.2s, text-decoration-color 0.2s;
}

.credit a:hover {
    color: var(--vp-c-brand-1);
    text-decoration-color: currentColor;
}

/* Phones: the pill becomes a small stacked card */
@media (max-width: 700px) {
    .pill {
        flex-direction: column;
        gap: 12px;
        padding: 20px 24px;
        border-radius: 28px;
        text-align: center;
    }

    .divider {
        display: none;
    }
}
</style>