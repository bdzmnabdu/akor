import axios from 'axios'

const BASE_URL = '/api'

class PinjamanService {
  async getPinjamanList() {
    const url = `${BASE_URL}/txn?fnc=fetchData;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848`
    try {
      const form = new FormData()
      form.append(
        'fnc',
        'fetchData;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848',
      )
      form.append('unifie', '0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848')
      form.append('urifie', 'None')
      form.append('pid', '20')
      form.append('mform_id', 'PJM')
      form.append('form_id', 'ZKOPPJM')
      form.append('form_version', '607')
      form.append(
        'rcd',
        '{"mformid":"PJM","mversion":"0","formid":"ZKOPPJM","form_version":"607","pid":"20","blockid":"LONLIST","source_type":"FUNCTION","rowfetch":20,"numpage":1,"findtext":"","tableid":"ImRhdC5sb2FubGlzdCI=","defwhere":"e30=","dtd":[],"orderby":"","first_record":0,"columns":[{"colname":"doc_num","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"mbr_mbrid","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"mbr_name","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"date_cair","coltype":"date","formatmask":"","summary_type":""},{"colname":"amount","coltype":"number","formatmask":"{:,.0f}","summary_type":""},{"colname":"term","coltype":"number","formatmask":"","summary_type":""},{"colname":"sisa_tenor","coltype":"number","formatmask":"","summary_type":""},{"colname":"int_type","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"interest","coltype":"number","formatmask":"{:,.2f}","summary_type":""},{"colname":"loan_code","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"loan_name","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"pokok","coltype":"number","formatmask":"{:,.0f}","summary_type":""},{"colname":"jasa","coltype":"number","formatmask":"{:,.0f}","summary_type":""},{"colname":"instal","coltype":"number","formatmask":"{:,.0f}","summary_type":""},{"colname":"remain","coltype":"vchar","formatmask":"{:,.0f}","summary_type":""},{"colname":"accum","coltype":"number","formatmask":"{:,.0f}","summary_type":""},{"colname":"outpok","coltype":"vchar","formatmask":"{:,.0f}","summary_type":""},{"colname":"outjasa","coltype":"vchar","formatmask":"{:,.0f}","summary_type":""},{"colname":"tot_am","coltype":"number","formatmask":"{:,.0f}","summary_type":""},{"colname":"status","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"apr","coltype":"vchar","formatmask":"","summary_type":""},{"colname":"rec_id","coltype":"","formatmask":"","summary_type":""}],"data_source_alias":"","fetch_all_record":"","auto_commit":1,"persistent":0}',
    )

      const res = await axios.post(url, form)
      return res.data
    } catch (error) {
      throw new Error('Error fetching pinjaman list: ' + error.message)
    }
  }

  async getPinjamanDetail(id) {
    const url = `${BASE_URL}/txn?fnc=runLib;opic=AkyejquMGB6TeNQ7mmLrw;csn=DEMOAKR;vars=%7B%22docnum%22%3A%2255000000823%22%7D;rc=JvXlb/d1vBQTgu3NYk4ljwHbsIQ7GZ%2BGfFgSC45NLrs%3D`
    try {
      const response = await axios.get(url)
      return response.data
    } catch (error) {
      throw new Error('Error fetching pinjaman detail: ' + error.message)
    }
  }
  async getMembership() {
    const url = `${BASE_URL}/txn?fnc=fetchData;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848`
    try {
      const form = new FormData()
      form.append(
        'fnc',
        'fetchData;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848',
      )
      form.append('unifie', '0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848')
      form.append('urifie', 'None')
      form.append('pid', '9')
      form.append('mform_id', 'PJM')
      form.append('form_id', 'ZKOPPJM')
      form.append('form_version', '607')
      form.append(
        'rcd',
        '{"mformid":"PJM","mversion":"0","formid":"ZKOPPJM","form_version":"607","pid":"9","blockid":"OPT_IDLIST","source_type":"TABLE","rowfetch":10,"numpage":1,"findtext":"","tableid":"Ik1CUl9NRU1CRVIi","defwhere":"ImNvbXBhbnk9JXMgYW5kIHRlcm1pbmF0aW9uPSdBJyI=","dtd":["1000"],"orderby":"","first_record":0,"columns":[{"colname":"mbrid","coltype":"","formatmask":"","summary_type":""},{"colname":"name","coltype":"","formatmask":"","summary_type":""},{"colname":"rec_id","coltype":"","formatmask":"","summary_type":""}],"data_source_alias":"","fetch_all_record":"","auto_commit":1,"persistent":0}',
      )

      const res = await axios.post(url, form)
      return res.data
    } catch (error) {
      throw new Error('Error fetching pinjaman detail: ' + error.message)
    }
  }

  async getMembership() {
    const url = `${BASE_URL}/txn?fnc=fetchData;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848`
    try {
      const form = new FormData()
      form.append(
        'fnc',
        'fetchData;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848',
      )
      form.append('unifie', '0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848')
      form.append('urifie', 'None')
      form.append('pid', '9')
      form.append('mform_id', 'PJM')
      form.append('form_id', 'ZKOPPJM')
      form.append('form_version', '607')
      form.append(
        'rcd',
        '{"mformid":"PJM","mversion":"0","formid":"ZKOPPJM","form_version":"607","pid":"9","blockid":"OPT_IDLIST","source_type":"TABLE","rowfetch":10,"numpage":1,"findtext":"","tableid":"Ik1CUl9NRU1CRVIi","defwhere":"ImNvbXBhbnk9JXMgYW5kIHRlcm1pbmF0aW9uPSdBJyI=","dtd":["1000"],"orderby":"","first_record":0,"columns":[{"colname":"mbrid","coltype":"","formatmask":"","summary_type":""},{"colname":"name","coltype":"","formatmask":"","summary_type":""},{"colname":"rec_id","coltype":"","formatmask":"","summary_type":""}],"data_source_alias":"","fetch_all_record":"","auto_commit":1,"persistent":0}',
      )

      const res = await axios.post(url, form)
      return res.data
    } catch (error) {
      throw new Error('Error fetching pinjaman detail: ' + error.message)
    }
  }

  //   async function createPinjaman(data) {
  //     const url = `${BASE_URL}/txn?fnc=commitTxn;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848`;

  //     try {
  //       const form = new FormData();

  //       // Append necessary fields
  //       form.append('fnc', 'commitTxn;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848');
  //       form.append('unifie', '0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848');
  //       form.append('urifie', 'None');
  //       form.append('mform_id', 'PJM');
  //       form.append('form_id', 'ZKOPPJM');
  //       form.append('form_version', '605');
  //       form.append('pid', '15');

  //       // Convert numeric fields to strings to avoid len() issues in backend
  //       const formattedData = data.map(record => ({
  //         ...record,
  //         tabledata: record.tabledata.map(item => ({
  //           ...item,
  //           colval: (typeof item.colval === 'number') ? item.colval.toString() : item.colval  // Convert number to string
  //         }))
  //       }));

  //       // Ensure the data you're appending is in the correct format
  //       form.append('rcd', JSON.stringify(formattedData)); // Ensure `data` is a valid object

  //       form.append('eps', '{}');

  //       const res = await axios.post(url, form);

  //       console.log('Response from API:', res.data);  // Log the full response to verify the structure
  //       return res.data;
  //     } catch (error) {
  //       throw new Error('Error creating pinjaman: ' + error.message);
  //     }
  //   }

  async updatePinjaman(id, data) {
    try {
      const response = await this.apiClient.put('/pinjaman/${id', pinjamandata)
      return response.data
    } catch (error) {
      throw new Error('Error updating pinjaman: ' + error.message)
    }
  }
  async deletePinjaman(id) {
    try {
      const response = await this.apiClient.delete(`/pinjaman/${id}`)
      return response.data
    } catch (error) {
      throw new Error('Error deleting pinjaman: ' + error.message)
    }
  }

  async createPinjaman(data) {
    const url = `${BASE_URL}/txn?fnc=commitTxn;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848`

    try {
      const form = new FormData()

      // Append necessary fields
      form.append(
        'fnc',
        'commitTxn;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848',
      )
      form.append('unifie', '0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848')
      form.append('urifie', 'None')
      form.append('mform_id', 'PJM')
      form.append('form_id', 'ZKOPPJM')
      form.append('form_version', '605')
      form.append('pid', '15')

      // Ensure data is formatted correctly
      const formattedData = data.map((record) => ({
        ...record,
        tabledata: record.tabledata.map((item) => ({
          ...item,
          colval: typeof item.colval === 'number' ? item.colval.toString() : item.colval, // Convert number to string
        })),
      }))

      console.log('Formatted Data:', JSON.stringify(formattedData)) // Log the data before sending

      form.append('rcd', JSON.stringify(formattedData)) // Ensure `data` is a valid object

      form.append('eps', '{}')

      // Make API request
      const res = await axios.post(url, form)

      console.log('Response from API:', res.data) // Log the response for debugging
      return res.data
    } catch (error) {
      // Catch and throw any errors encountered
      throw new Error('Error creating pinjaman: ' + error.message)
    }
  }

  async createSatle(data) {
    const url = `${BASE_URL}/txn?fnc=commitTxn;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848`

    try {
      const form = new FormData()

      // Append necessary fields
      form.append(
        'fnc',
        'commitTxn;srt=0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848',
      )
      form.append('unifie', '0380453485380a836fa164847ddcfc9fbaedbd9c565f11f0a8a4b633f9e1c848')
      form.append('urifie', 'None')
      form.append('mform_id', 'PJM')
      form.append('form_id', 'ZKOPPJM')
      form.append('form_version', '605')
      form.append('pid', '15')

      // Ensure data is formatted correctly
      const formattedData = data.map((record) => ({
        ...record,
        tabledata: record.tabledata.map((item) => ({
          ...item,
          colval: typeof item.colval === 'number' ? item.colval.toString() : item.colval, // Convert number to string
        })),
      }))

      console.log('Formatted Data:', JSON.stringify(formattedData)) // Log the data before sending

      form.append('rcd', JSON.stringify(formattedData)) // Ensure `data` is a valid object

      form.append('eps', '{}')

      // Make API request
      const res = await axios.post(url, form)

      console.log('Response from API:', res.data) // Log the response for debugging
      return res.data
    } catch (error) {
      // Catch and throw any errors encountered
      throw new Error('Error creating pinjaman: ' + error.message)
    }
  }
}

export default PinjamanService

const abjA = { name: 'John Doe', docNo: '12345', mbrid: '67890' }
const dataA = {
  data: {
    doc_date: '23-01-2025',
    mbr_company: '1000',
    mbr_mbrid: '10011',
    amount: 10000000.0,
    term: 12.0,
    date_cair: null,
    svm: null,
    svy: null,
    evm: null,
    evy: null,
    int_type: null,
    interest: 1.33,
    int_am: 901221.2620354202,
    int_adm: 1.5,
    am_adm: 152284.26395939104,
    tot_am: 11053505.525994811,
    instal: 921125.4604995677,
    accum: null,
    remain: null,
    status: null,
    pay_type: null,
    inct_code: null,
    curency: null,
    proid: null,
    plafon_am: 10152284.263959391,
    loan_code: 'FGS',
    lon_desc: null,
    stl_doc_num: null,
    settlement: null,
    settlement_fee: null,
    settlement_amount: null,
    settlement_by: null,
    settlement_date: null,
    settlement_pokok: null,
    stldesc: null,
    stl_apr_status: null,
    apr_stl_by: null,
    apr_stl_date: null,
    apr: null,
    aprinfo: null,
    createdinfo: null,
    modifiedinfo: null,
  },
}
const pinjamandata = { argt: 'vars', argl: JSON.stringify(dataA) }
