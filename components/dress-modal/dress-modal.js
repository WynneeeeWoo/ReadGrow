Component({
  properties: {
    accessories: {
      type: Array,
      value: []
    },
    equippedId: {
      type: null,
      value: null
    }
  },

  data: {
    list: []
  },

  observers: {
    'equippedId, accessories': function (equippedId, accessories) {
      this.updateList(equippedId, accessories);
    }
  },

  lifetimes: {
    attached() {
      this.updateList(this.data.equippedId, this.data.accessories);
    }
  },

  methods: {
    updateList(equippedId, accessories) {
      const source = accessories || this.data.accessories || [];
      const currentEquipped = arguments.length === 0 ? this.data.equippedId : equippedId;
      const list = source.map((item) => ({
        ...item,
        isEquipped: item.id === currentEquipped,
        iconPath: item.iconPath || '/assets/icons/crown.svg'
      }));
      this.setData({ list });
    },

    onSelectAccessory(e) {
      const { id } = e.currentTarget.dataset;
      const item = this.data.list.find((entry) => entry.id === id);
      if (!item || !item.unlocked) return;
      this.triggerEvent('select', {
        accessoryId: item.isEquipped ? null : item.id
      });
    },

    onClose() {
      this.triggerEvent('close');
    },

    noop() {}
  }
});
