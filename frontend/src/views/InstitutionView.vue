<template>
  <div class="institution-view">
    <h2>投中网</h2>
    <ul>
      <li v-for="item in institutionData" :key="item.id">
        {{ item.id }} - <a :href="item.link" target="_blank">{{ item.title }} -{{ item.subtitle }} </a>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'InstitutionView',
  props: {
    institutionData: {
      type: Array,
      required: true
    }
  }
};
</script>