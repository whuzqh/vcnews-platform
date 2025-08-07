<template>
  <div class="home-container">
    <div class="tabs">
      <button @click="activeTab = 'financing'" :class="{ active: activeTab === 'financing' }">融资</button>
      <button @click="activeTab = 'institution'" :class="{ active: activeTab === 'institution' }">机构</button>
      <button @click="activeTab = 'overseas'" :class="{ active: activeTab === 'overseas' }">海外</button>
    </div>
    <div class="content">
      <FinancingView v-if="activeTab === 'financing'" :financingData="financingData" />
      <InstitutionView v-if="activeTab === 'institution'" :institutionData="institutionData" />
      <OverseasView v-if="activeTab === 'overseas'" :overseasData="overseasData" />
    </div>
  </div>
</template>

<script>
import FinancingView from './FinancingView.vue';
import InstitutionView from './InstitutionView.vue';
import OverseasView from './OverseasView.vue';
import { fetchFinancingData, fetchInstitutionData, fetchOverseasData } from '../services/apiService';

export default {
  name: 'Home',
  components: { FinancingView, InstitutionView, OverseasView },
  data() {
    return {
      activeTab: 'financing',
      financingData: [],
      institutionData: [],
      overseasData: []
    };
  },
  async created() {
    this.financingData = await fetchFinancingData();
    this.institutionData = await fetchInstitutionData();
    this.overseasData = await fetchOverseasData();
  }
};
</script>

<style scoped>
.home-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.tabs button {
  padding: 10px 20px;
  background: #eee;
  border: none;
  cursor: pointer;
}
.tabs button.active {
  background: #42b983;
  color: white;
}
.content {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  padding: 10px;
  border-bottom: 1px solid #eee;
}
</style>