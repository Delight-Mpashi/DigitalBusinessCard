<template>
  <div class="checklistItem mt-6 mx-2 flex items-center">
    <div class="relative" style="line-height: 0">
      <input
        v-model="downloadCheckList[index].checked"
        class="checkbox cursor-pointer appearance-none bg-blue-100 h-12 w-12 border-blue-200 rounded border transition-colors duration-200 checked:bg-blue-800 checked:border-blue-800 focus:outline-none"
        :class="
          downloadCheckList[index].checked
            ? 'hover:border-transparent focus:border-transparent'
            : 'hover:border-blue-400 focus:border-blue-400'
        "
        type="checkbox"
        :id="'check' + index"
        aria-label="checkbox"
      />
      <img
        alt="checkmark"
        src="~/assets/icons/check.svg"
        class="absolute top-0 left-0 m-3 z-10 pointer-events-none select-none transition-opacity duration-200"
        :class="item.checked ? 'opacity-100' : 'opacity-10'"
      />
    </div>
    <p class="ml-3">{{ item.label }}</p>
  </div>
</template>

<script>
export default {
  props: ['downloadCheckList', 'item', 'index'],
}
</script>
