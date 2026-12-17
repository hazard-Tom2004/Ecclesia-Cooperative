const objectives = [
  "To produce an agricultural model that will achieve quick returns on investments by lowering external inputs.",
  "To develop repeatable, sustainable and profitable agricultural practices for animal (and particularly small ruminant) husbandry",
  "To create a viable, sustainable, integrated agricultural models that can be adopted (with slight modifications) all across Nigeria.",
  "To encourage animal husbandry (particularly goat farming) by already existing crop farmers and reduce the effects posed by intermittent gluts and scarcities on farmers by diversification of products and thus stabilize food prices.",
  "To promote rural development by encouraging agripreneurs to live on-farm",
  "To produce land owner agripreneurs by offering skills transfer and internship training, thereby promoting rural development and household livelihood.",
];

const longTermImpacts = [
  "University of Ibadan being the first to establish a training scheme for agripreneurs that ends with the candidates being mentored till they become agents of wealth creation.",
  "Creation of 1000 to 2000 certified agripreneurs within 10 years",
  "Establishment of profitable alumni-led farms with support from financial institutions.",
  "Growth of livestock sector through data driven breeding and feeding methods leading to increased profitability of livestock farming systems.",
  "Strengthened University-Industry ties.",
];

const productionUnits = [
  { title: "Crop Production and Processing", description: "Food and fodder crop production (yam, beans, groundnuts, cassava, maize, sweet potato), irrigation methods, composting, forage production and conservation, Moringa and Shaya production, seedling production, agro-forestry/ plantation trees, market gardening (cabbage, lettuce), palm oil, garri, cassava flour, groundnut cake, palm-kernel cake, drying (fruits and vegetables).", duration: "4 months", cost: "₦300,000" },
  { title: "Poultry", description: "Broilers, Layers, Cockerels and Improved local chicken, Turkey, geese, ducks and guinea fowl. Cage construction.", duration: "2 months", cost: "₦200,000" },
  { title: "Mammals", description: "Pigs, Cattle, sheep and Goat production and management, Animal nutrition and feed formulation.", duration: "2 months", cost: "₦250,000" },
  { title: "Micro-Livestock", description: "Rabbit, snails, Grasscutter and bees, Housing and Cage construction.", duration: "2 months", cost: "₦200,000" },
  { title: "Fish Farming", description: "Maggot production, concrete pond/ earthen pond/tarpaulin pond production.", duration: "3 months", cost: "₦200,000" },
  { title: "Agro-food processing", description: "Slaughtering and meat processing, fish processing/ smoking, snacks and pastry making, drinks (juices, syrups, preserves and smoothies), Dairy (yoghurt, cheese and ice-cream)", duration: "2 months", cost: "₦350,000" },
  { title: "Agribusiness", description: "S.M.A.R.T. skills for agribusiness, understanding and managing natural resources, marketing, financial education and business plan writing", duration: "3 months (Weekend Course)", cost: "₦100,000", note: "THIS ASPECT OF THE TRAINING IS MANDATORY FOR LOAN ACQUISITION" },
  { title: "Agricultural Machinery", description: "Agricultural equipment care, handling and maintenance, tractor driving and operation, equipment handling and repairs.", duration: "1 month", cost: "₦100,000" },
];

export function TrainingProposalContent() {
  return <article className="proposal-content">
    <header className="proposal-cover" data-reveal>
      <p><strong>THE DEPARTMENT OF ANIMAL SCIENCE</strong></p>
      <p><strong>UNIVERSITY OF IBADAN</strong></p>
      <p><strong>IN PARTNERSHIP WITH</strong></p>
      <p><strong>ECCLESIA CHRISTIAN AGRICULTURAL FARMERS MULTIPURPOSE COOPERATIVE SOCIETY LIMITED</strong></p>
      <p><strong>INTRODUCES</strong></p>
      <h2 id="proposal-title"><strong>ANIMAL PRODUCTION AND PROCESSING VOCATIONAL TRAINING SCHEME (APPVoTS)</strong></h2>
    </header>

    <section className="proposal-section" data-reveal>
      <h3>INTRODUCTION</h3>
      <p>Poverty is a very daunting scourge in Africa and in other developing nations. Poverty is a virtue only when it is a personal choice, and Africans will escape poverty, when the poor themselves become transformed into agents of wealth creation in significantly large numbers. This scourge can only be combated by empowerment of the poor because human potential is the world's most important resource for fighting poverty and inequality.</p>
      <p>No country on earth has meaningfully reduced poverty and achieved long-term economic growth by relying on foreign aid which is politically motivated and often comes with subtle, unwholesome strings attached.</p>
      <p>Agriculture is a critical pillar towards sustaining economic growth and therefore cannot be ignored. Agricultural development is central to economic development and must be emphasized, not just because we want food, but because we want development. Growth in agriculture provides a stimulus to growth in other sectors.</p>
      <p>Farmers in the developing world therefore need an agriculture that will improve their lives, not one that will impoverish them, and the earth on which they depend. Indigenous (preferably renewable) resources must be the mainstay of our future. Worldwide, farmers and researchers are experimenting with ecological farming. Numerous and diverse practical systems have been developed all exemplifying LEISA (low external input systems of agriculture). These systems view the integrated farm, forest, or agro-forest as basic for ecological land use. They try to develop and maintain agro-systems in which natural processes are regulated such that soil fertility will be maintained or improved. All agro-ecosystems are ultimately modifications of natural environments and are therefore logically possible to sustain.</p>
      <p>Ecological farming systems recognize that the social aims of agriculture are just as important as the financial profitability. They regard diversification of agricultural production as a means to enable any region to be self-sufficient in food production. Sustainable economic growth with a higher standard of living and better quality of life can only come from "grassroots entrepreneurs" who understand that, for Africa, which has a relatively high uneducated populace, agricultural business, and in particular crop-tree-animal polycultures which are more sustainable and require low external inputs, are the surest ways to eradicate poverty.</p>
      <p>Agriculture is labour intensive which is a good thing for lowering unemployment rates. It provides employment opportunities at various levels: managers, product developers/research officers, engineers, mechanics, field hands, cleaners, etc. If Nigerians, particularly the youths are gainfully employed, turning to crime will lose its attraction.</p>
      <p>A Kibbutz is a collective community that was traditionally based on agriculture. It was through this kind of communal, self-help model that the State of Israel was able to quickly develop after it was recreated on the 14th of May 1948. Agriculture has been the pillar of development of all empires and of the industrialized and emerging economies.</p>
      <p>A communal, cooperative type of agriculture for Nigerian youths will address the flight of poor and hungry people from rural areas to the cities. Instead, these people will be able to remain in their rural homes having work to do, healthy food to eat, and the resources to maintain their social responsibilities. This would also ensure better security on our rural lands.</p>
      <p>Nigerian youths have repeatedly refused to go into the business of farming despite all government efforts to train and empower them in this direction. One major reason for this is because, in Nigeria, farming is perceived as a 'low class' job, inferior to 'white collar' jobs and meant only for the uneducated and poor. In addition, 'one-man' agricultural enterprises are often very laborious, wasteful, and financially risky, with no certainty of profits at the end of the day due to fluctuating food prices and weather conditions beyond the farmers ability to manipulate or control.</p>
      <p>These problems can only be addressed by enticing youths (who are a strong and virile labour force) back to agriculture using the 'kibbutz' type system of communal farming where, collectively, they can achieve more output for any given input and initial capital costs (housing, borehole digging, bio-digester construction etc.) can be spread over a wider and larger range of products. On-farm housing units must be provided for these youths as well as uninterrupted electricity supply. This becomes essential, not only for the processing of produce in excess of immediate market demand (for storage for sale at a later date), but also to power light, water pumps, ICT facilities and on-farm recreational facilities.</p>
    </section>

    <div className="proposal-two-column">
      <section className="proposal-section" data-reveal>
        <h3>VISION</h3>
        <p>To produce agripreneur youths who are self-sufficient and useful assets to themselves and the society and enable them to foster connections to compete favorably with their peers in agribusiness.</p>
      </section>
      <section className="proposal-section" data-reveal>
        <h3>MISSION</h3>
        <p>To work on the mindset of the trainees and inculcate in them a "pride in labour" and the spirit of entrepreneurship, with a more practically oriented training that will ensure their ease of integration into future agribusinesses.</p>
        <p>To enable projects that start on the farm and end with the production of processed goods of marketable quality as well as initiate a platform where "town and gown" can harmonize to give our trainees the mentors, connections and financial assistance they require to start their own businesses.</p>
      </section>
    </div>

    <section className="proposal-section" data-reveal>
      <h3>PROBLEM STATEMENT</h3>
      <p>Poverty and recurrent famines continue to plague Africa. Child malnutrition leading to impaired cognitive reasoning may be a major reason for the poor quality of African leadership. In Nigeria, the continuous emergence of mediocre leaders discourages virtue because excellence goes unrewarded. Injustice, tribalism, religious bigotry, lack of integrity, instant gratification, pride and power drunkenness lead to mismanagement and misappropriation of national resources and result in under-development and suffering. The confusion and chaos in Nigeria is a deliberate, short-sighted strategy in the hands of the political class to cover their tracks and remain beyond the reaches of the law. With history not being widely taught in schools, no records exist to enable youths make wise electoral decisions. This shows that Nigeria's problems are being created, sustained and enjoyed by the ruling political class; hence it is not their interest to eradicate it.</p>
      <p>Nigerian citizens are no better than the leaders, being the "pool" from which these are drawn. In an attempt to succeed these politicians, they devise 'get rich quick' schemes which involve fraud, forgery, kidnapping, arms-deals, armed robbery, prostitution, human trafficking, militancy and drug trafficking among other vices. Graduates with certificates but no skills abound due to exam malpractices with resultant high unemployment rates. This monstrosity has grown to unimaginable proportions and is now beyond the control of its creators. Previous government attempts at youth empowerment and training were not followed through to their sustainable conclusion due to corruption hence the benefits are short lived.</p>
    </section>

    <section className="proposal-section" data-reveal>
      <h3>PROPOSED SOLUTION</h3>
      <p>Our proposed solution is empowerment of grass-roots agripreneurs with a mindset different to that of the average Nigerian where virtue rather than vice is applauded. A 12 to 18 month training in agribusiness financials, agricultural production and processing, ancillary agricultural services, modern techniques and technology with adequate practical exposure will be offered on the demonstration farms where trainees will be shielded from the negative pressures of mainstream society while being mentored to acquire a different set of personal values based on integrity, discipline and pride in labor. A databank with detailed information on each candidate will be kept for future contact thereby forming an ever-increasing network of regenerated youths. After training at demonstration farms located within and outside the University, the trainees will be posted to commercial farms for industrial attachment and qualified candidates will be given opportunity to join cooperative farms after their training with the attached benefits of employment opportunities and loan acquisition.</p>
    </section>

    <section className="proposal-section" data-reveal>
      <h3>OBJECTIVES</h3>
      <ul>{objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
    </section>

    <section className="proposal-section" data-reveal>
      <h3>PROJECT JUSTIFICATION</h3>
      <p>The need to satisfy the legitimate desire of our less privilege citizens to be part of social networks and accepted as 'equals' with their counterparts who go in for formal education can be achieved by providing opportunity for a more practically oriented agricultural training in a University setting with a certificate of completion of training awarded to successful candidates. In addition, the outside posting to commercial farms will enable them to make necessary contacts and associations with people in the industry and off-takers of agricultural produce.</p>
    </section>

    <section className="proposal-section" data-reveal>
      <h3>LONG TERM IMPACT AND SUSTAINABILITY</h3>
      <ol>{longTermImpacts.map((impact) => <li key={impact}>{impact}</li>)}</ol>
    </section>

    <section className="proposal-section proposal-units-section" data-reveal>
      <h3>AGRIPRENEUR TRAINING SCHEME PRODUCTION UNITS</h3>
      <div className="production-unit-grid">{productionUnits.map((unit) => <article className="production-unit-card" key={unit.title} data-reveal>
        <h4>{unit.title}</h4><p>{unit.description}</p>
        <dl><div><dt>Duration</dt><dd>{unit.duration}</dd></div><div><dt>Cost</dt><dd>{unit.cost}</dd></div></dl>
        {unit.note && <p className="production-unit-note"><strong>{unit.note}</strong></p>}
      </article>)}</div>
    </section>

    <section className="proposal-section proposal-category" data-reveal>
      <h3>CATEGORY 1.</h3>
      <h4>For members of the general public who wish to become socio-economic agripreneurs.</h4>
      <p>This category of training is for candidates with little or no basic knowledge of agriculture who wish to become farm business owners.</p>
      <p><strong>Training Duration:</strong> 12-18 months.<br /><strong>Costs:</strong> ₦1,250,000</p>
      <p>Candidates will be given access to train in all units of production at a discounted rate. When trainees successfully complete their training, they will be assisted to become socio-economic agripreneurs through the cooperative system of communal farming with loan acquisition prospects.</p>
      <p className="proposal-payment-note"><strong>Note: For this category of trainees, personalized payment plans are available</strong></p>
    </section>

    <section className="proposal-section proposal-category" data-reveal>
      <h3>CATEGORY 2:</h3>
      <h4>For the general public interested in specialization in limited areas of agriculture.</h4>
      <p>These candidates will choose any production unit of their choice to specialize in.</p>
    </section>

    <section className="proposal-section proposal-category" data-reveal>
      <h3>FIELD TRIPS:</h3>
      <p>Field trips to places of interest are purely optional and can be arranged but are not included in the main training program and their cost is not covered by tuition. Full cost of field trips will be borne by participants.</p>
    </section>
  </article>;
}
