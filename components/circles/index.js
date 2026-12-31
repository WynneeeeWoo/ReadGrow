Component({
  properties: {
    posts: { type: Array, value: [] },
    postingPermission: { type: String, value: 'Cards 预设卡' }
  },

  data: {
    selectedCircle: 'class',
    visiblePosts: []
  },

  observers: {
    'posts, selectedCircle': function (posts, selectedCircle) {
      this.updateVisiblePosts(posts || [], selectedCircle || 'class');
    }
  },

  lifetimes: {
    attached() {
      this.updateVisiblePosts(this.data.posts || [], this.data.selectedCircle || 'class');
    }
  },

  methods: {
    updateVisiblePosts(posts, selectedCircle) {
      const visiblePosts = posts
        .filter((post) => (post.circles || []).indexOf(selectedCircle) !== -1)
        .map((post) => {
          const isBerry = post.badgeVariant === 'berry';
          return Object.assign({}, post, {
            isBerry,
            cheerLabel: post.cheered
              ? 'Cheered 已加油 (' + post.cheerCount + ')'
              : 'Cheer 加油'
          });
        });

      this.setData({ visiblePosts });
    },

    onSelectCircle(e) {
      const circle = e.currentTarget.dataset.circle;
      if (circle && circle !== this.data.selectedCircle) {
        this.setData({ selectedCircle: circle });
      }
    },

    onShareTap() {
      this.triggerEvent('share');
    },

    onCheerTap(e) {
      this.triggerEvent('cheer', { postId: e.currentTarget.dataset.id });
    },

    onWantTap(e) {
      this.triggerEvent('want', { postId: e.currentTarget.dataset.id });
    }
  }
});
