<template>
  <Film :shot="$nav.currentSlideRoute?.meta?.slide?.frontmatter?.shot ?? 'title'"
        :subs="$nav.currentSlideRoute?.meta?.slide?.frontmatter?.subs ?? []"
        :clicks="$nav.clicks" :page="$nav.currentPage" :presenter="$nav.isPresenter" />
</template>
