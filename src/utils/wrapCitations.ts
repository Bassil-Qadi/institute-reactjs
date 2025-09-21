import { escape } from "querystring";

export interface Citation {
  quote: string;
  source_doc: string;
  page_number: number;
  page: number;
  source_doc_name: string;
  source_doc_title: string;
  reference_id: number;
  source_doc_checksum: string;
  original_text: string;
  //optional
  pubmed_data?: {
    pmid: string;
    title: string;
    abstract: string;
    journal: string;
    year: string;
  }
  document_hash: string;
}
const getSourceId = (citations: Citation[], source_doc: string) => {
  // i want to get all source docs, then return the index of the source doc in all sources docs array
  // i want distinct source docs
  const source_docs = citations.map(citation => citation.source_doc_name).sort()
  const distinct_source_docs = [...new Set(source_docs)]
  console.log("!@#!@#pair", distinct_source_docs,"source_doc",source_doc)
  return distinct_source_docs[source_doc-1]
}
export const wrapInlineCitations = (text: string, citations: Citation[], chatItemId: string): string => {
  // Updated regex to match both single and multiple citations
  const citationRegex = /\[([0-9,\s;]+)\]/g;
  let citationIndex = 0;
  console.log("###citations###", citations)
  return text.replace(citationRegex, (match, p1) => {
    try {
      // console.log("match", match)
      // console.log("p1", p1)
      // Split multiple citations if they exist
      const citationPairs = p1.split(';').map((pair: string) => pair.trim());
      // Create buttons for each citation pair
      const buttons = citationPairs.map((pair: string) => {
        // Find all citations for the same document and page
        console.log("######citations######", citations)
        // console.log("pair", pair)
        const paris = pair.split(',')
        console.log("!@#!@#pair", paris,citationIndex,citations)
        const source_name = getSourceId(citations, paris[0])
        const updatedPair = `${source_name},${paris[1]}`
        console.log("!@#!@#pair!@#!@#", source_name,paris[1])

        // return
        let original_citation = citations.find(c=>c.source_doc_name == source_name && (c.page == parseInt(paris[1]) || c.page_number == parseInt(paris[1])))
        if (!original_citation)
        {
          original_citation = citations.find(c=>(c.page == parseInt(paris[1]) || c.page_number == parseInt(paris[1])))
          console.log("!@#!@#ccccc!@#!@#",citations, source_name,paris)
          // alert(JSON.stringify({
          //   "source_name":source_name,
          //   "pageNumver":parseInt(paris[1])
          // }))

        }
        console.log("!@#!@#pair", paris,citationIndex,citations)
        citationIndex++;
        if (original_citation.pubmed_data) {
          const my_citation = original_citation
          // console.log("my_citation",JSON.stringify(my_citation))
          const pubmed_data = JSON.parse(JSON.stringify(my_citation)).pubmed_data
          // console.log("pubmed_data", pubmed_data)
          return `<button  class="citation-button bg-blue-500/10 text-blue-500 rounded-md px-2 py-0.5 !font-normal" data-citation-ref="${pubmed_data.pmid}" data-chat-item-id="${chatItemId}"  data-citation="${pair}"   data-quote="${pubmed_data.abstract}" 
                  data-source="${my_citation?.source_doc}" data-source-checksum="${my_citation?.source_doc_checksum}" data-source-name="${my_citation?.source_doc_name}" data-source-title="${pubmed_data.title}">[${pair}]</button>`;
        }
        
        const original_citations = citations.filter(c => (c.page == parseInt(paris[1]) || c.page_number == parseInt(paris[1])) && c.source_doc_checksum == original_citation?.source_doc_checksum)
        const related_quotes = original_citations.map(c => c.original_text).join('\n')

        // alert(JSON.stringify(original_citation))

        // console.log("citations", citations)
        // console.log("original_citation", original_citation)
        
        // Join multiple quotes with a delimiter if they exist
        // console.log("### original_citation?.source_doc_checksum", original_citation?.source_doc_checksum)
        // console.log("###paris[1]", paris[1])
        // console.log("###citations", citations)
        // console.log("related_quotes", related_quotes)
        // alert(quotesString)
        // i'd like to
        // i'd like to check if it need to be encoded or not
        const escapedQuotes = encodeURIComponent(related_quotes)          
        // console.log("quotesString", quotesString)
        // console.log("original_citation", original_citation)
        const citation_ref = crypto.randomUUID()
        const additional_css_classes = citationIndex == 0 ? "border border-blue-500" : ""
        const button = `<button  class="citation-button bg-blue-500/10 text-blue-500 rounded-md px-2 py-0.5 !font-normal ${additional_css_classes}" data-msg-id="${chatItemId}" data-citation-ref="${citation_ref}"  data-citation="${pair}" data-quote="${escapedQuotes}" 
                  data-source="${original_citation.source_doc_name}" data-source-checksum="${original_citation.source_doc_checksum}" data-source-name="${original_citation.source_doc_name}" data-source-title="${original_citation.source_doc_title}" data-chat-item-id="${original_citation._id}">[${pair.split(',')[0]},${parseInt(paris[1])+1}]</button>`;
        return button;
      });

      // Join the buttons with a space between them
      return buttons.join(' ');
    } catch (error) {
      console.error('Error processing citation:', error);
      // Fallback for any errors
      return `<button class="citation-button" data-citation="Error">Error</button>`;
    }
  });
};