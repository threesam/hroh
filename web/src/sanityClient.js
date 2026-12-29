import {createClient} from '@sanity/client'
import { api } from '../../studio/sanity.json'
const { projectId, dataset } = api

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2023-02-04',
  useCdn: true
})

export default client
