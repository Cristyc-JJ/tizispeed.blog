import type { Theme } from 'vitepress'

import './styles/main.css'

import ThemeLayout from '../../../components/ThemeLayout.vue'
import HomeHeroSimple from '../../../components/HomeHeroSimple.vue'
import HomeTopThree from '../../../components/HomeTopThree.vue'
import HomeNeedTable from '../../../components/HomeNeedTable.vue'
import HomeBrandDetails from '../../../components/HomeBrandDetails.vue'
import HomeProsConsTable from '../../../components/HomeProsConsTable.vue'
import HomeUseCaseTable from '../../../components/HomeUseCaseTable.vue'
import HomeFullRanking from '../../../components/HomeFullRanking.vue'
import HomeEditorialSections from '../../../components/HomeEditorialSections.vue'
import BrandProfile from '../../../components/BrandProfile.vue'
import BrandCompareSimple from '../../../components/BrandCompareSimple.vue'
import TrafficCalculatorSimple from '../../../components/TrafficCalculatorSimple.vue'
import ArticleListSimple from '../../../components/ArticleListSimple.vue'
import ArticleRelated from '../../../components/ArticleRelated.vue'
import PagefindSearch from '../../../components/PagefindSearch.vue'

export default {
  Layout: ThemeLayout,
  enhanceApp({ app }) {
    app.component('HomeHeroSimple', HomeHeroSimple)
    app.component('HomeTopThree', HomeTopThree)
    app.component('HomeNeedTable', HomeNeedTable)
    app.component('HomeBrandDetails', HomeBrandDetails)
    app.component('HomeProsConsTable', HomeProsConsTable)
    app.component('HomeUseCaseTable', HomeUseCaseTable)
    app.component('HomeFullRanking', HomeFullRanking)
    app.component('HomeEditorialSections', HomeEditorialSections)
    app.component('BrandProfile', BrandProfile)
    app.component('BrandCompareSimple', BrandCompareSimple)
    app.component('TrafficCalculatorSimple', TrafficCalculatorSimple)
    app.component('ArticleListSimple', ArticleListSimple)
    app.component('ArticleRelated', ArticleRelated)
    app.component('PagefindSearch', PagefindSearch)
  }
} satisfies Theme
