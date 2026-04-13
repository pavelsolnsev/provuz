<template>
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_6789_32906)">
      <path
        d="M23.8 0H4.2C1.8804 0 0 1.8804 0 4.2V23.8C0 26.1196 1.8804 28 4.2 28H23.8C26.1196 28 28 26.1196 28 23.8V4.2C28 1.8804 26.1196 0 23.8 0Z"
        :fill="isWhite ? 'white' : '#37AEE2'"
      />
      <path
        d="M10.8828 22.0938C10.2812 22.0938 10.3359 21.875 10.1719 21.3281L8.42188 15.5859L21.8203 7.71094"
        :fill="isWhite ? 'white' : '#C8DAEA'"
      />
      <path
        d="M10.8828 22.0938C11.2656 22.0938 11.4844 21.875 11.7578 21.6562L14.2188 19.3047L11.1562 17.4453"
        :fill="isWhite ? 'var(--base-blue)' : '#A9C9DD'"
      />
      <path
        d="M11.1562 17.4453L18.539 22.8594C19.3047 23.3516 19.9609 23.0781 20.1797 22.0938L23.1875 7.98438C23.4609 6.78125 22.6953 6.23438 21.875 6.61719L4.32028 13.3984C3.17184 13.8359 3.17184 14.5469 4.10153 14.8203L8.64059 16.2422L19.0312 9.625C19.5234 9.35157 19.9609 9.46094 19.6328 9.84375"
        :fill="isWhite ? 'var(--base-blue)' : '#F6FBFE'"
      />
    </g>
    <defs>
      <clipPath id="clip0_6789_32906">
        <rect width="28" height="28" fill="white" />
      </clipPath>
    </defs>
  </svg>
</template>

<script setup>
defineProps({
  isWhite: {
    type: Boolean,
    default: false
  }
});
</script>
