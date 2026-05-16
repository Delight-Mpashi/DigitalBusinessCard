<template>
  <div class="colour-control mt-6 flex flex-col items-start" v-on-clickaway="() => closeColourPalette(name)">
    <div class="colour-control__row">
      <button
        type="button"
        :style="{ backgroundColor: colors[name].color }"
        class="colour-control__swatch"
        :aria-label="`Choose ${label}`"
        @click="toggleColourPalette(name)"
        @keydown.esc.prevent="closeColourPalette(name)"
      ></button>
      <div class="colour-control__meta">
        <p>{{ label }}</p>
        <span>{{ colors[name].color }}</span>
      </div>
    </div>
    <transition name="palette">
      <div
        class="colour-palette"
        v-show="colors[name].openPalette"
      >
        <colorpicker
          theme="light"
          :color="colors[name].color"
          @changeColor="changeColour($event, name)"
        ></colorpicker>
      </div>
    </transition>
  </div>
</template>

<script>
import colorpicker from '@caohenghu/vue-colorpicker'
import { directive as onClickaway } from 'vue-clickaway2'
export default {
  components: {
    colorpicker,
  },
  directives: {
    onClickaway: onClickaway,
  },
  props: ['name', 'label', 'colors'],
  methods: {
    toggleColourPalette(name) {
      Object.keys(this.colors).forEach((key) => {
        this.colors[key].openPalette = key === name
          ? !this.colors[key].openPalette
          : false
      })
    },
    changeColour({ hex }, name) {
      this.colors[name].color = hex
    },
    closeColourPalette(name) {
      this.colors[name].openPalette = false
    },
  },
}
</script>
<style lang="scss">
.palette-enter-active,
.palette-leave-active {
  transition: transform 0.2s ease;
  transform-origin: left top;
}
.palette-enter,
.palette-leave-to {
  transform: scale(0);
}
.colour-control {
  min-width: 0;
  width: 100%;
}
.colour-control__row {
  display: flex;
  align-items: center;
  min-width: 0;
  width: 100%;
}
.colour-control__swatch {
  width: 3rem;
  height: 3rem;
  flex: 0 0 3rem;
  margin-right: 0.75rem;
  border-radius: 0.25rem;
  border: 2px solid rgba(49,69,154,0.22);
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.colour-control__swatch:hover,
.colour-control__swatch:focus {
  border-color: #31459a;
  box-shadow: 0 0 0 3px rgba(49,69,154,0.12);
  outline: none;
}
.colour-control__meta {
  min-width: 0;
}
.colour-control__meta p {
  margin: 0;
}
.colour-control__meta span {
  display: inline-block;
  margin-top: 0.25rem;
  font-family: monospace;
  font-size: 0.78rem;
  color: #6373b5;
}
.colour-palette {
  position: relative;
  z-index: 1000;
  margin-top: 0.85rem;
  width: max-content;
  max-width: 100%;
  border-radius: 0.5rem;
  overflow: hidden;
}
.hu-color-picker {
  box-shadow: none;
  &.light {
    background: #ffffff;
    .color-type {
      .name {
        background: #eef3ff;
        color: #31459a;
      }
      .value {
        background: #eef3ff;
        color: #31459a;
      }
    }
  }
  & > div:nth-last-child(-2n + 2),
  .color-alpha {
    display: none;
  }
  .color-show {
    display: grid;
    justify-items: flex-start;
    canvas {
      width: 100% !important;
    }
  }

  & > div:last-of-type {
    .colors {
      margin: 0;
      margin-top: 0.5rem;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(5, 30px);
      grid-column-gap: 0.5rem;
      .item {
        box-shadow: none;
        margin: 0;
        width: auto;
        height: 30px;
        &:hover {
          transform: none;
        }
        &:nth-last-child(-n + 14) {
          display: none;
        }
      }
    }
    .history {
      display: none;
    }
  }
}
</style>
