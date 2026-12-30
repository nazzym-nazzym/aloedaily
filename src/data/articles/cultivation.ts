import { Article } from '../types';
import { CLINICAL_STUDIES } from '../studies';
import { CULTIVATION_RECOVERY_ARTICLES } from './cultivation-recovery';
import { CULTIVATION_PROPAGATION_ARTICLES } from './cultivation-propagation';
import { CULTIVATION_ENVIRONMENT_ARTICLES } from './cultivation-environment';
import { CULTIVATION_BOTANY_ARTICLES } from './cultivation-botany';

const CORE_CULTIVATION_ARTICLES: Article[] = [
  {
    slug: 'how-to-harvest-aloe-leaf-without-killing-plant',
    pillar: 'cultivation',
    title: 'How to Harvest Aloe Leaves Without Damaging the Mother Plant: A Horticulturist\'s Guide',
    metaTitle: 'How to Harvest Aloe Vera Without Killing the Plant (Pro Guide)',
    metaDescription: 'Learn how to harvest mature outer aloe leaves cleanly with zero plant stress. Step-by-step incision angles, tool sterilization, and callus recovery.',
    publishedAt: '2025-01-12',
    updatedAt: '2025-02-20',
    readTimeMinutes: 6,
    authorId: 'horticulture-desk',
    reviewedById: 'botanical-research-desk',
    badge: 'Horticulture Guide',
    howToTotalTime: 'PT15M',
    howToTools: ['Sterilized razor utility knife', 'Clean cutting board', 'Tall drinking glass'],
    howToSupplies: ['70% Isopropyl rubbing alcohol', 'Clean paper towel'],
    directAnswer: 'To harvest an aloe vera leaf safely: 1) Choose a plump, mature outer leaf at the very base of the plant; 2) Using a sterilized, razor-sharp utility knife, make a clean horizontal incision through the white leaf base right where it connects to the main stem; 3) Never tear or pull with your hands, and never cut the upright central leaves; 4) Leave the cut surface dry for 3 days to form a hard waterproof callus.',
    tableOfContents: [
      { id: 'anatomy-of-growth', title: 'The Anatomy of Growth: Why You Must Never Cut the Center', level: 2 },
      { id: 'which-leaves-to-pick', title: 'How to Identify the Perfect Harvest-Ready Leaf', level: 2 },
      { id: 'the-clean-cut', title: 'The 4-Step Surgical Harvest Technique', level: 2 },
      { id: 'post-cut-care', title: 'Post-Harvest Plant Recovery & Callus Healing', level: 2 },
      { id: 'faqs', title: 'Frequently Asked Questions', level: 2 }
    ],
    htmlContent: `
      <section id="anatomy-of-growth">
        <h2>The Anatomy of Growth: Why You Must Never Cut the Center</h2>
        <p>In succulent horticulture, the most frequent mistake beginners make is harvesting the upright, central spear-like leaves because they appear tender and vibrant.</p>
        <p><strong>Cutting the center of an aloe plant damages its primary growth engine.</strong></p>
        <p>Aloe plants are monocots that grow from a single central growing point called the <strong>apical meristem</strong>. That tight cluster of upright leaves in the center is where every future leaf originates. If you slice into that central crown, the plant permanently loses its ability to produce new vegetative growth. It will either slowly rot or spend years struggling to produce offshoot basal pups while the mother plant declines.</p>
        <p>Always harvest from the <strong>lowest, outermost ring of leaves</strong> closest to the soil. These are the oldest, thickest leaves on the plant. They contain the highest concentration of mature acemannan gel, and the plant is physiologically prepared to shed them as it expands upward.</p>
      </section>

      <section id="which-leaves-to-pick">
        <h2>How to Identify the Perfect Harvest-Ready Leaf</h2>
        <p>Selecting the optimal leaf ensures you harvest dense, acemannan-rich therapeutic gel without setting back the plant's photosynthetic vitality. Always bypass the tender upright inner leaves—which constitute the vegetative engine of the plant—and focus exclusively on the lowest, horizontal outer ring. A prime harvest-ready leaf displays distinctive morphological characteristics: plump turgidity that resists gentle thumb pressure, an intact jade-green cuticle free from sunken brown necrotic spots, and a substantial baseline breadth measuring at least three-quarters of an inch thick at its widest midpoint. Harvesting leaves that satisfy these botanical markers guarantees maximal nutrient density while encouraging the rosette to channel energy into apical leaf emergence.</p>
        <ul>
          <li><strong>Thickness:</strong> At least three-quarters of an inch thick at the widest midpoint. It should feel firm like a cold cucumber, not hollow or squishy.</li>
          <li><strong>Coloration:</strong> Deep, rich jade green without pale yellowing or translucent water blisters.</li>
          <li><strong>Length:</strong> At least 8 to 12 inches long. Harvesting miniature leaves from juvenile plants stunts root system development.</li>
        </ul>
      </section>

      <section id="the-clean-cut">
        <h2>The 4-Step Surgical Harvest Technique</h2>
        <p>Executing a clean, surgical cut preserves the vascular integrity of the central rosette and minimizes opportunistic fungal inoculation. Always equip yourself with a razor-sharp horticultural knife or utility blade sterilized with 70% isopropyl alcohol—ragged shears crush vascular bundles and delay wound healing. Make a precise incision right at the leaf sheath insertion point, angling slightly away from the central trunk to avoid gouging adjacent tissues. As the outer parenchyma separates, the plant's defensive yellow aloin sap will bead along the perimeter; allow the wound to air dry and suberize in indirect light for 48 hours without irrigation, establishing a tough, callused protective barrier.</p>
      </section>

      <section id="post-cut-care">
        <h2>Post-Harvest Plant Recovery &amp; Callus Healing</h2>
        <p>After severing a mature outer leaf, the mother plant immediately diverts metabolic resources toward sealing the exposed vascular tissue. Keep the container in bright, indirect light with steady airflow and withhold all irrigation for 72 hours. During this window, the moist white stub dries, darkens slightly at the outer margin, and hardens into a waterproof suberin callus that blocks fungal and bacterial entry.</p>
        <p>Avoid misting the rosette or dusting the stump with wet compost; once the stub feels completely papery and dry to the touch, resume your normal seasonal watering schedule. Do not harvest another leaf from the same plant for at least 3 to 4 weeks.</p>
      </section>
    `,
    scientificCitations: [
      CLINICAL_STUDIES['botanical-cam-winter-2008'],
      CLINICAL_STUDIES['iasc-standards-monograph-2020'],
    ],
    howToSteps: [
      {
        name: 'Step 1: Sterilize Your Blade with Rubbing Alcohol',
        text: 'Wipe a clean, razor-sharp utility knife or paring knife with 70% isopropyl alcohol and let it air dry for 30 seconds. Plant cuts are open vascular wounds; unsterilized garden shears can introduce bacterial soft rot (Pectobacterium / Erwinia).'
      },
      {
        name: 'Step 2: Gently Pull the Leaf Outward',
        text: 'Using your non-dominant hand, gently pull the target outer leaf away from the main central trunk to expose the pale white sheath at the base.'
      },
      {
        name: 'Step 3: Make a Clean Horizontal Slice at the Base',
        text: 'Slice smoothly through the white fibrous base within a quarter-inch of the main stem. You should feel a crisp cut as the blade slices through the vascular bundles. Never rip or twist the leaf off with your hands, as tearing creates ragged margins that rot easily.'
      },
      {
        name: 'Step 4: Keep the Mother Plant Bone-Dry for 72 Hours',
        text: 'Set the harvested leaf aside for kitchen aloin draining. Do not water the mother plant for 3 full days. The cut wound will weep latex sap, dry out, and oxidize into a tough, suberized, waterproof callus that seals out airborne fungal spores.'
      }
    ],
    faqs: [
      {
        question: 'Will the harvested leaf grow back from where I cut it?',
        answer: 'No, individual cut leaves do not regenerate or grow longer. However, removing mature outer leaves encourages photosynthetic energy redistribution, prompting the central crown to produce fresh new leaves.'
      },
      {
        question: 'How many leaves can I take off a single plant at one time?',
        answer: 'Take no more than 1 or 2 outer leaves at a time from an indoor potted plant. Never remove more than 20% to 25% of the plant\'s total leaf mass in a single season to prevent photosynthetic starvation of the root system.'
      }
    ],
    relatedSlugs: ['how-to-remove-aloin-from-aloe-leaf', 'fix-soft-mushy-aloe-leaves']
  },
  {
    slug: 'fix-soft-mushy-aloe-leaves',
    pillar: 'cultivation',
    title: 'Why Are My Aloe Leaves Soft and Squishy? The Root Rot Diagnostic & Emergency Cinnamon Surgery',
    metaTitle: 'Why Are Aloe Leaves Soft & Squishy? Root Rot Emergency Fix',
    metaDescription: 'Learn why aloe leaves turn brown and translucent, and follow our evidence-based emergency repotting protocol to rescue root-rotted succulents.',
    publishedAt: '2025-01-26',
    updatedAt: '2025-02-20',
    readTimeMinutes: 7,
    authorId: 'horticulture-desk',
    reviewedById: 'botanical-research-desk',
    badge: 'Horticulture Diagnostic',
    howToTotalTime: 'PT48H',
    howToTools: ['Sterilized pruning shears', 'Clean newspaper', 'Unglazed terracotta pot with drainage hole'],
    howToSupplies: ['Organic Ceylon ground cinnamon', 'Coarse pumice or perlite', 'Granite grit', 'Organic succulent potting soil'],
    directAnswer: 'Aloe leaves turn soft, mushy, and translucent because of root rot caused by dense, waterlogged soil and overwatering. When roots sit in damp soil, fungal pathogens (Pythium and Phytophthora) destroy root hairs, suffocating the plant and causing leaf cells to rupture with water. To save the plant: unpot immediately, amputate all black/mushy roots, dust wounds with ground cinnamon, let the bare plant dry for 48 hours, and repot in dry gritty soil.',
    tableOfContents: [
      { id: 'the-root-rot-diagnosis', title: 'The Diagnostic: Is It Dying of Thirst or Drowning in Soil?', level: 2 },
      { id: 'why-cactus-soil-fails', title: 'Why Commercial "Cactus Soil" Is Often a Death Sentence', level: 2 },
      { id: 'emergency-cinnamon-surgery', title: 'The 4-Step Emergency Cinnamon Repotting Protocol', level: 2 },
      { id: 'the-gritty-mix-recipe', title: 'The Mineral-Rich 3:2:1 Gritty Substrate Recipe', level: 2 },
      { id: 'faqs', title: 'Frequently Asked Questions', level: 2 }
    ],
    htmlContent: `
      <section id="the-root-rot-diagnosis">
        <h2>The Diagnostic: Is It Dying of Thirst or Drowning in Soil?</h2>
        <p>In succulent cultivation, the most frequent diagnostic paradox is mistaking overwatering for dehydration. When aloe owners notice limp, soft foliage, the intuitive response is often to pour more water into the pot.</p>
        <p><strong>In waterlogged soil, adding water accelerates total root collapse.</strong></p>
        <p>Here is the underlying plant physiology: when an aloe root system remains in saturated substrate, anaerobic conditions foster opportunistic water molds (<em>Pythium</em> and <em>Phytophthora</em>). These pathogens rapidly destroy delicate root hairs. Deprived of functioning roots, the plant can no longer take up moisture or oxygen. The leaves begin to cannibalize their internal water-storing parenchyma cells, collapsing into a soft, translucent gel. While the foliage appears collapsed, the root zone is drowning.</p>
        
        <div class="overflow-x-auto my-6">
          <table class="w-full text-left border-collapse border border-emerald-200">
            <thead>
              <tr class="bg-emerald-50 text-emerald-900">
                <th class="p-3 border border-emerald-200">Visual & Tactile Clue</th>
                <th class="p-3 border border-emerald-200">Overwatering (Root Rot Emergency)</th>
                <th class="p-3 border border-emerald-200">True Underwatering (Thirsty Plant)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="p-3 border border-emerald-200 font-medium">Leaf Texture</td>
                <td class="p-3 border border-emerald-200 text-rose-800 font-medium">Squishy, water-balloon soft, jelly-like</td>
                <td class="p-3 border border-emerald-200 text-amber-800 font-medium">Thin, puckered, wrinkled like leather</td>
              </tr>
              <tr>
                <td class="p-3 border border-emerald-200 font-medium">Coloration</td>
                <td class="p-3 border border-emerald-200">Translucent pale yellow, muddy brown, black base</td>
                <td class="p-3 border border-emerald-200">Dull grayish-green, tips turning dry and pinkish-bronze</td>
              </tr>
              <tr>
                <td class="p-3 border border-emerald-200 font-medium">Stem & Base</td>
                <td class="p-3 border border-emerald-200 text-rose-800">Soft, wobbles loosely in pot, foul swampy smell</td>
                <td class="p-3 border border-emerald-200">Rock solid in pot, zero foul odor</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="why-cactus-soil-fails">
        <h2>Why Commercial "Cactus Soil" Is Often a Death Sentence</h2>
        <p>Standard retail potting mixes labeled "Cactus & Succulent Soil" typically consist of 70% to 80% finely milled sphagnum peat moss and composted forest products. While suitable for arid nursery climates with high air exchange, indoors these dense organic materials act like moisture-retaining sponges, staying wet for weeks at a time.</p>
        <p>In their native Arabian Peninsula habitat, aloe plants thrive in gritty mineral substrates where seasonal precipitation drains rapidly through gravel within minutes, leaving roots aerated.</p>
      </section>

      <section id="emergency-cinnamon-surgery">
        <h2>The 4-Step Emergency Cinnamon Repotting Protocol</h2>
        <p>When chronic overwatering induces hypoxic root collapse, rapid intervention is essential to prevent anaerobic pathogens from ascending into the central stem. Unpot the aloe immediately, gently shaking loose the soggy compost to expose the subterranean architecture. Use sterilized shears to excise all blackened, hollow, or slimy root strands until only firm, creamy-white or pale yellow vascular cords remain. Dust every surgical wound liberally with ground Ceylon cinnamon—a natural horticultural fungicide rich in cinnamaldehyde that suppresses <em>Fusarium</em> and <em>Pythium</em> spores—before allowing the root system to air dry on dry paper towels for 24 to 36 hours prior to repotting.</p>
      </section>

      <section id="the-gritty-mix-recipe">
        <h2>The Mineral-Rich 3:2:1 Gritty Substrate Recipe</h2>
        <p>Replicating the arid, fractured limestone terrain of the Arabian Peninsula is the single most effective defense against recurrent root rot. Discard moisture-retentive peat blends in favor of an open, fast-draining mineral substrate that allows irrigation water to cascade freely past succulent roots within seconds while maintaining oxygen-rich macropores. Mix three parts porous horticultural pumice or perlite, two parts coarse non-clumping granite grit or calcined clay (such as Turface), and one part low-peat organic potting soil. This inorganic-dominant matrix dries evenly within 48 to 72 hours, stimulating vigorous lateral root branching and eliminating the soggy conditions where root pathogens proliferate.</p>
        <ul>
          <li><strong>3 Parts:</strong> Coarse horticultural pumice or perlite (provides permanent aeration macropores).</li>
          <li><strong>2 Parts:</strong> Coarse crushed granite grit or calcined clay (NOT fine playground sand, which compacts).</li>
          <li><strong>1 Part:</strong> High-quality organic potting soil or compost (supplies baseline cation-exchange nutrition).</li>
        </ul>
        <p>Always use an <strong>unglazed terracotta pot</strong> with a generous bottom drainage hole. Terracotta's porous ceramic walls facilitate radial moisture evaporation, preventing water stagnation in the root zone.</p>
      </section>
    `,
    scientificCitations: [
      CLINICAL_STUDIES['botanical-cam-winter-2008'],
    ],
    howToSteps: [
      {
        name: 'Step 1: Unpot Immediately & Shake Free Soil',
        text: 'Do not wait for saturated soil to dry. Remove the aloe from its container immediately. Shake away wet peat and gently rinse the root system under cool tap water to inspect vascular health.'
      },
      {
        name: 'Step 2: Amputate Black & Slimy Roots',
        text: 'Healthy aloe roots are firm, turgid, and cream-white to pale yellow. Decayed roots appear dark brown or black, feel slimy, and pull apart easily. Using sharp, alcohol-sterilized shears, excise all decayed tissue back to clean, firm, healthy root or stem tissue.'
      },
      {
        name: 'Step 3: The Ceylon Cinnamon Dusting',
        text: 'Dust all cut root wounds with organic ground cinnamon. Cinnamaldehyde functions as a natural botanical antifungal and desiccating agent, helping dry moist incisions and inhibiting opportunistic fungal colonization without damaging sensitive plant tissues.'
      },
      {
        name: 'Step 4: The 48-Hour Air Dry & Dry Repot',
        text: 'Place the bare-root plant on clean paper towels in a warm, shaded location with good airflow for 48 hours to allow incisions to suberize and form a firm callus. Repot into completely dry gritty substrate. Withhold water for 10 full days to encourage new root emergence.'
      }
    ],
    faqs: [
      {
        question: 'Can squishy leaves turn back into firm green leaves?',
        answer: 'No. Once cellular turgor pressure ruptures internal cell walls, that tissue cannot regenerate. Use clean shears to excise fully necrotic, mushy leaves at the stem margin to prevent opportunistic bacterial progression.'
      },
      {
        question: 'What if all the roots have rotted away to the stem?',
        answer: 'If the central apical meristem remains green and firm, excise the rotting basal stem tissue back to clean green tissue. Dust thoroughly with cinnamon, allow the stem to callus for 7 to 10 days on a dry shelf, and set the base into dry coarse pumice. Adventitious roots typically emerge within 4 to 6 weeks.'
      }
    ],
    relatedSlugs: ['how-to-harvest-aloe-leaf-without-killing-plant']
  }
];

export const CULTIVATION_ARTICLES: Article[] = [
  ...CORE_CULTIVATION_ARTICLES,
  ...CULTIVATION_RECOVERY_ARTICLES,
  ...CULTIVATION_PROPAGATION_ARTICLES,
  ...CULTIVATION_ENVIRONMENT_ARTICLES,
  ...CULTIVATION_BOTANY_ARTICLES,
];

