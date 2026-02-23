export default {
  computed: {
    permissions() {
      return this.$store.state.permissions.permTypes;
    },
  },
};
