<template>
  <div class="overseas-view">
    <h2>crunchbase</h2>
    <ul>
      <li v-for="item in overseasData" :key="item.id">
        {{ item.id }} - <a :href="item.link" target="_blank">{{ item.title }}</a>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'OverseasView',
  props: {
    overseasData: {
      type: Array,
      required: true
    }
  }
};
</script>