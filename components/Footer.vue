<template>
  <footer class="mt-32 mx-4 flex flex-col">
    <div class="flex flex-col justify-center items-center">
      <div
        class="logo w-12"
        v-html="require(`~/assets/icons/logo.svg?include`)"
      ></div>
      <!-- <p class="font-extrabold leading-tight">
        Digital&nbsp;Business&nbsp;Card
        <br />
        Generator
      </p> -->
      <p class="font-extrabold text-xl mt-2 leading-tight">Spectrum Credit Limited</p>
    </div>
    <p class="mt-6 text-center text-blue-700">
      There When
      <a
        class="underline text-blue-800 font-extrabold hover:text-blue-700 focus:text-blue-700 transition-colors duration-200"
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        >You Need Us.</a
      >
    </p>

  </footer>
</template>

<script>
export default {}
</script>

<style>
</style>
