// Nestword's dictionary and seed words.
//
// SEEDS are the three-letter words a round can start from. Each one was
// picked because plenty of longer English words contain it whole, so a
// player always has somewhere to grow: ART hides in PART, PARTY, SMART,
// HEART and DEPART; OWL hides in BOWL, HOWL and even KNOWLEDGE.
//
// WORDS is the game's whole vocabulary, one space-separated string. A typed
// word counts when it is in here (or is a plain plural / -ed / -ing / -er /
// -est / -ly form of a word in here, which the game checks itself). The list
// favours everyday words a player might actually think of, and it is thick
// with words that contain a seed, because those are the moves of the game.

export const SEEDS = [
  'age', 'ant', 'ape', 'arc', 'are', 'arm', 'art', 'ash', 'ask', 'ate',
  'bar', 'bat', 'bee', 'bow', 'box', 'boy', 'bus', 'cap', 'car', 'cat',
  'cow', 'cup', 'cut', 'day', 'dog', 'ear', 'eat', 'egg', 'end', 'eye',
  'fan', 'fun', 'hat', 'ice', 'ink', 'jam', 'key', 'lap', 'law', 'leg',
  'man', 'map', 'net', 'new', 'not', 'one', 'out', 'owl', 'pan', 'par',
  'pat', 'pen', 'pet', 'pin', 'pot', 'rat', 'raw', 'red', 'rib', 'rid',
  'rig', 'rip', 'rob', 'rod', 'rot', 'row', 'rub', 'rug', 'run', 'sad',
  'sap', 'sat', 'saw', 'sea', 'see', 'set', 'sin', 'sip', 'sit', 'six',
  'sky', 'son', 'spy', 'sub', 'sum', 'sun', 'tab', 'tag', 'tap', 'tar',
  'tea', 'ten', 'the', 'tie', 'tin', 'tip', 'toe', 'ton', 'top', 'toy',
  'try', 'tub', 'two', 'use', 'van', 'war', 'wax', 'way', 'web', 'wed',
  'wet', 'who', 'wig', 'win', 'wit', 'won', 'yes', 'you', 'zip', 'zoo',
];

const WORD_TEXT = `
able about above abroad absent absorb absurd accent accept access accident
acclaim acrobat across action active actor actress actual acute adapt add
address adept admire admit adopt adore adorn advance advantage adventure
advertise advice advise affair afraid after again age agency agenda agent
ages ago agree ahead aid aim air airport alarm album alert alike alive
alley allow almost alone aloud alpha already also alter always amaze amber
amend amount amuse anchor ancient anger angle angry animal ankle announce
annual another answer antique anxiety apart apology appeal appear apple
apply appoint approach apron arch arcade arcane area arena argue arise
arm army armor aroma around arrange arrest arrive arrow article artist
artistic ashamed ask asleep aspect assess asset assign assist assume assure
athlete atmosphere atom attach attack attempt attend attract auction audience
author autumn avenue average avoid awake award aware awful awkward axis
baby bachelor back bacon badge baggage bake balance balcony ball balloon
banana band bank banner bar bare bargain barge bark barn barrel barrier
base basic basin basket bath bathe battle bay beach beam bean bear beast
beat beauty become bed bee beef beep beer beetle before beg begin behave
behind believe bell belong below belt bench bend benefit beside best bet
better beyond bible bicycle bid big bill bind bird birth biscuit bite
bitter black blade blame blank blast blaze bleed blend bless blind blink
block blood bloom blossom blow blue blur blush board boast boat body boil
bold bolt bomb bond bone bonus book boost boot border borrow boss bother
bottle bottom bounce bound bowl bowtie boxer boxing brain branch brave
bread break breath breathe breeze brick bride bridge brief bright bring
brisk broad broccoli broken broom brother brow brown brunch brush bubble
bucket budget buffalo build bulb bulk bull bullet bundle burden burn burst
busboy bush business busy butcher butter button buy buzz
cabbage cabin cable cage cake calm camel camera camp campus canal cancel
candle candy canoe canvas canyon capable capital captain capture carbon
card care career careful cargo carnation carpet carrot carry cartoon carve
case cash casino castle casual cat catch cattle cause cave ceiling
celebrate cell cement census center century cereal certain chain chair
chalk champion chance change channel chaos chapter charge charm chart chase
chat cheap check cheese chef chemical chest chicken chief child chimney
choice choose chop chorus church churn cinema circle citizen civil claim
clap clarify clash class classic claw clay clean clear clerk clever click
client cliff climb clinic clock close cloth cloud club clue coach coast
cobweb code coffee coin cold collapse collar collect college color column
combat combine comedy comfort comic command comment commerce common company
compare compass compete complain complete compose compound computer conceal
concept concert conclude concrete condition conduct confess confide confirm
confuse congratulate connect conquer consent consider consist constant
consult contact contain content contest context continue contract control
convenient conversation cook cookie cool copper copy coral cord core corn
corner correct corridor cost cottage cotton couch cough could council count
country county couple course cousin cover coward cowbell cowboy cowhide cowl
cozy crack craft crash crater crawl crazy cream create creature credit
creek crew cricket crime crisp critic crop cross crouch crowd crucial cruel
cruise crumb crunch crush cry crystal culture cupboard cupcake curious
current curtain curve cushion custom cut cutlery cutout cycle
daily dairy damage damp dance danger dare dark darling dash data date dawn
daylight daytime deadline deal dear debate debt decade decide declare
decorate decrease deep deer defeat defend define delay delicate delight
deliver demand democracy demolish dense dentist deny depart depend deposit
depth deputy derive describe desert design desk despair despite dessert
detail detect develop device devote diagram dial diamond diary dice dictate
diesel diet differ dig dignity dilemma dinner dinosaur direct dirt dirty
disappear disaster discipline discount discover discuss disease disguise
dish dismiss display distance distant ditch dive divide dizzy doctor
document dogma dogwood doll dolphin domain donate donkey donor door dose
double doubt dove down dozen draft dragon drain drama drape draw drawer
dream dress drift drill drink drip drive drop drown drum dry duck duel
dull dumb dump dune during dusk dust dutch duty dwarf dynamic
eager eagle ear early earn earnest earth ease easel east easy eat echo
economy edge edit educate education effort egg egghead eggnog eggplant
either elbow elder elect elegant elephant elevator elite else embark
embarrass embrace emerge emotion empire employ empty enable enact enamel
encounter end endless ending endorse endure enemy energy engage engine
english enhance enjoy enlarge enough enrich enroll ensure enter entire
entry envelope episode equal equip era erase erect errand error erupt
escape escort essay essence estate esteem ethics evade evening event every
everyday evidence evil evoke exact exam example exceed exchange excite
excuse execute exercise exile exist exit exotic expand expect expense
expensive experience experiment explain explode explore export expose express
extend extra extreme eyebrow eyelid eyesight
fabric face factor factory fade faint faith falcon fall false fame family
famous fan fancy fanfare fandom fantastic fare farm farmer fashion fast
fat fate father faucet fault favor fear feast feather feature february
federal fee feed feel fellow fence festival fetch fever few fiber fiction
field fierce figure file fill film filter final finance find fine finger
finish fire firm first fiscal fish fit fitness fix flag flame flank flap
flash flat flavor flee fleet flesh flex flight flip float flock flood
floor flour flow fluent flush fly foam focus fog foil fold folk follow
fond food fool foot forbid force forest forget fork form formal format
former fortune forward fossil foster found fountain fox fraction fragile
frame free freeze frequent fresh friction friend fright fringe frog front
frost frown frozen fruit fuel fulfill fun function funeral fungus funnel
funny fur furniture further future
gadget gain galaxy gallery game gap garage garden garlic garment gas gasp
gate gather gauge gaze gear gem gender general genius gentle genuine
gesture ghost giant gift giggle ginger giraffe girl give glad glance glare
glass glide glimpse globe gloom glory glove glow glue goal goat goblet
goddess gold golf good goose gorge gossip govern gown grab grace grade
grain grant grape grasp grass grateful grave gravity graze great green
greet grief grin grip grit grocery ground group grow growl growth grunt
guard guess guest guide guilt guitar gum gun gust gutter guy gym
habitat hair haircut half hall halo halt hammer hamster hand handicap
handle handsome hang happen happy harbor hard harm harness harsh harvest
hat hatchet hate have hawk hazard head heal health hear heard heart heat
heaven heavy hedge heel height heir helicopter hello helmet help hence
herb herd here hero hesitate hidden high highway hike hill hint hip hire
history hit hobby hockey hold hole holiday hollow home honest honey honor
hood hoof hook hope horizon horn horror horse hose hospital host hotel
hour house hover howl hub huge human humble humor hungry hunt hurdle hurry
hurt husband hush hut hymn
ice iceberg icon idea ideal identify idle idol ignore ill image imagine
imitate immense immune impact impair impart implement imply import impose
impress improve impulse inch incident include income increase index indoor
indulge industry infant infect inflame inflate influence inform ingredient
inherit initial inject ink inkling inland inlet inner innocent input insect
inside insight insist inspect inspire install instant instead insult intact
intend intense interact interest internal internet interpret interrupt
interval intimate introduce invent invest invite involve iron island issue
item ivory
jacket jaguar jam jamboree jar jazz jealous jeans jelly jewel job join
joint joke jolly journal journey joy judge juice jump jungle junior junk
justice justify
kangaroo keen keep kernel kettle key keyboard keyhole keyword kick kid
kind kingdom kiss kit kitchen kite kitten knee kneel knife knock knot know
knowledge koala
label labor lace lack ladder lady lagoon lake lamb lamp lance land lane
language lantern lap lapel lapse laptop large laser last latch late later
laugh laundry lava law lawn lawsuit lawyer layer lazy leader leaf league
lean learn lease leather leave lecture ledger leek left leg legacy legal
legend legible leisure lemon lend length lens leopard lesson letter level
lever liberty library license lid life lift light lightning like limb limit
linen linger link lion lip liquid list listen little live lizard load loaf
loan lobster local locate lock lodge logic lonely long look loose lord lose
loss lot loud lounge love loyal lucid luggage lumber lunar lunch lung
luxury lyric
machine mad magic magnet maid mail main maintain major make mammal manage
manager mandate mango manner mansion manual manufacture maple mapping march
margin marine mark market marriage mask mass master match mate material
math matrix matter mature maximum maze meadow meal mean measure meat
mechanic medal media medicine medium meek meet melody melon melt member
memory mend mental mention menu mercy merge merit merry message metal meter
method middle might mild milk mill mimic mind mine minimum minor mint
minute miracle mirror misery miss mistake mix mobile mock mode model modern
modest modify moist moment monarch money monitor monkey monster month mood
moon moral more morning mosquito moss most motel mother motion motor motto
mountain mouse mouth move movie much mud muffin mule multiply mural murmur
muscle museum mushroom music must mutual mystery myth
nail naive name napkin narrow nasty nation native nature near neat neck
need needle negative neglect neighbor neither neon nephew nerve nest net
nettle network neutral never new newborn newest newspaper next nice niche
niece night noble nod noise nominate noodle noon nor normal north nose
notable note nothing notice notion novel now nuclear number nurse nut
oak oasis oath obey object oblige obscure observe obtain obvious occasion
occupy occur ocean october odd odor off offer office often oil old olive
olympic omit once one onion online only open opera opinion opponent oppose
option orange orbit orchard order organ origin orphan other otter ought
ounce our outcome outfit outrage outside oval oven over overlap owe owl
own owner oxide oxygen oyster
pace pack paddle page pain paint pair palace palm panda panel panic pant
panther pantry paper parade paragraph parcel pardon parent park parrot part
partner partly party pass passage passenger passion past pastry patch path
patio patient patrol pattern patty pause paw pay payment pea peace peach
peak peanut pear pearl peasant pebble pedal peer pen penalty pencil penguin
pennant penny pension people pepper perceive perfect perform perfume perhaps
period permanent permit person pet petal petunia phase phone photo phrase
piano pick picnic picture pie piece pier pig pigeon pile pill pilot pin
pinch pine pink pinpoint pinwheel pioneer pipe pirate pitch pity pizza
place plain plan plane planet plant plastic plate play plaza plead pleasant
please pledge plenty plot plow pluck plug plum plunge plural plus pocket
poem poet poetry point poison polar pole police policy polish polite poll
pond pony pool poor popular pore port portion pose position possess post
pot potato potion pottery pouch pound pour powder power practical praise
pray precise predict prefer prepare presence present preserve president press
pretend pretty prevent price pride priest primary prime prince principal
print prior prison private prize probable problem proceed process produce
product profit profound program progress project promise prompt proof proper
property prosper protect proud prove provide prowl prune public pudding
puddle puff pull pulp pulse pumpkin punch pupil puppy purchase purity
purpose purse push put puzzle pyramid
quaint quake quality quantum quarrel quarter queen query quest question
quick quiet quilt quit quiz quota quote
rabbit raccoon race rack radar radio rag rage raid rail rain raise rally
ram ramp ranch random range rapid rare rash rate rather ratio rational
rattle rattlesnake raven raw ray reach react read ready realm reap rear
reason rebate rebel rebuild recall receive recent recipe recite reckon
record recycle reduce reef refer refine reflect reform refuse regard region
register regret regular rehearse reign relax release relief rely remain
remark remedy remember remind remote remove render renew renewal rent repair
repeat repel replace reply report represent request rescue resemble reserve
reside resist resolve resort resource respect respond rest restore result
retain retire return reveal revenue review revive reward rhyme rib ribcage
ribbon rice rich rid riddle ride ridge rifle right rigid rigor rigging rim
ring rinse riot ripe ripen ripple rise risk rival river road roam roar
roast rob robbery robe robin robot robust rock rocket rod rodeo rodent
rogue role roll roof rookie room root rope rose rotate rotten rough round
route routine row rowboat rowdy royal rub rubber rubble ruby rudder rude
rug rugged ruin rule rumble rumor run runner running runway rural rush rust
`;
const WORD_TEXT_2 = `
sad saddle sadness safe sail saint salad salary sale salmon salon salt
salute same sample sanction sand sane sap sapling sappy sarcasm sash sat
sateen satellite satin satire satisfy saturate saturday sauce save savor
saw sawdust sawmill say scale scan scare scatter scene scent schedule
scheme scholar school science scissors scoff scold scoop scope scorch score
scorn scowl scramble scrap scratch scream screen screw script scrub sculpt
sea seal seam search season seat seaside second secret section secure see
seed seek seem seep seer segment seize select sell semester send senior
sense sentence separate sequel series serious serve service session set
settle setting seven several severe sew shade shadow shaft shake shallow
shame shape share shark sharp shatter shave shear shed sheep sheet shelf
shell shelter shift shine ship shiver shock shoe shoot shop shore short
shot should shout shove show shower shred shrimp shrine shrink shrub shrug
shut shy sick side sigh sight sign signal silence silk silly silver similar
simple sin since sing single sink sinister sip siphon sir sister sit
sitcom site situate six sixteen sixty sixth size skate sketch ski skill
skin skirt sky skydiving skyline skyscraper skyward slab slam slap slash
slate slave sled sleep sleet slice slide slight slim sling slip slogan
slope slot slow slug slump small smart smash smell smile smoke smooth snack
snail snake snap snare snatch sneak sneer sneeze sniff snore snort snow
snug soak soap soccer social sock soda sofa soft soil solar soldier solid
solo solve son sonata song sonnet soon soothe sorrow sort soul sound soup
sour source south souvenir sow space spare spark spawn speak special
species specific speech speed spell spend sphere spice spider spill spin
spirit split sponsor spoon sport spot spouse spray spread spring sprinkle
sprout spy spyglass square squash squeak squeeze squirrel stable stack
stadium staff stage stain stair stake stale stall stamp stand staple star
stare start state station statue status stay steady steak steal steam
steel steep steer stem step stereo stern stew stick stiff still sting stir
stitch stock stomach stone stoop stop store storm story stove straight
strain strand strap strategy straw stray stream street stress stretch
strict strike string strip strive stroke stroll strong structure struggle
stubborn student studio study stuff stumble style subject submit substance
subtle suburb subway succeed such sudden suffer sugar suggest suit suite
sum summary summer summit sumo sun sunburn sundae sunday sunshine sunset
super supper supply support suppose supreme sure surface surge surprise
surrender surround survey survive suspect sustain swallow swamp swap swarm
sway swear sweat sweep sweet swell swift swim swing switch sword symbol
sympathy symptom syrup system
tab table tablet taboo tackle tactic tail take tale talent talk tall tame
tan tangle tank tap tape tapestry tapir taproom target tariff tarot tart
task taste tattoo tax taxi tea teach team tear tease teaspoon teapot
technical tedious teem teen tell temper temple tempt ten tenant tender
tennis tense tenfold tent term terrace terrible test text thank theater
theme then theory therapy there thermal thick thief thigh thin thing think
third thirst thorn thorough thought thousand thread threat three thrill
thrive throat throne through throw thumb thump thunder thus ticket tide
tidy tie tier tiger tight tile till timber time tin tingle tinsel tint
tiny tip tiptoe tire tissue title toast today toddler toe together tomato
tomorrow ton tone tongue tonic tonight too tool tooth top topaz topic
topple torch tornado torpedo torture toss total touch tough tour towel
tower town toy toybox trace track trade tradition traffic trail train
trait tramp transfer transform translate transmit transport trap trash
travel tray tread treasure treat treaty tree tremble trench trend trial
tribe tribute trick trigger trim trio trip triumph troop trophy trouble
trousers trout truck true truly trumpet trunk trust truth try trying tub
tuba tube tuck tug tulip tumble tuna tune tunnel turkey turn turtle tutor
twice twig twin twirl twist two type typical
ugly ulcer ultimate umbrella unable unaware uncle uncover under undo unfair
unfold unhappy uniform union unique unit unite universe unknown unless
unlock until unusual update upgrade uphold upon upper upset urban urge
usage use used useful user usual utility utmost utter
vacant vacuum vague vain valley valve van vanguard vanilla vanity vapor
variety various vary vase vast vault vegetable vehicle velvet vendor
venture venue verb verdict version very vessel veteran veto vex viable
vibrant vice victim victory video view village vine vintage vinyl violin
virtual virus visa visible vision visit visual vital vivid vocal voice
void volcano volume volunteer vote vowel voyage vulnerable
wade wage wagon waist wait wake walk wall walnut wander want war ward
warehouse warm warn warp warrant warranty wash waste watch water wave wax
waxen waxwork waxy way ways weak wealth weapon wear weary weather weave
web webcam webbed website wed wedding wedge wedlock wednesday wee weed week
weekday weekend weigh weird welcome weld welfare well west wet wetness
wettest whale what wheat wheel when where whip whirl whisper whistle white
who whole wholesale whom whose why wicked wide widow width wife wig wiggle
wigwam wild will win wind windmill window wine wing winner winter wipe
wire wisdom wise wish wit witch with witness witty wizard wobble wok wolf
woman wonder wonderful wont wonky wood wool word work world worry worse
worship worth would wound wrap wrath wreath wreck wrestle wrinkle wrist
write written wrong wrote
yacht yak yam yank yard yarn yawn year yeast yell yellow yes yesterday
yet yield yoga yogurt yoke yolk you young your yours yourself youth yoyo
zeal zebra zen zero zigzag zinc zip zipline zipper zippy zone zoo zoology
zoologist zoom
`;

// Extra containers for the thinner seeds, so no seed is a dead end:
// JAM also hides in PAJAMAS, DOG in HOTDOG and WATCHDOG, MAP in ROADMAP,
// EYE in EYEBALL, ZOO in ZOOPLANKTON, and so on.
const WORD_TEXT_3 = `
pajamas spyware toecap toyland twosome boyhood tomboy hotdog bulldog
watchdog roadmap maps sadder sadly sawmill seesaw sawdust gossip sipper
tiptoe multiple stipend wettest yesterday eyesight basket flask mask task
bowler bowstring mailbox toolbox boxcar cupcake hiccup occupy eggcup
eyeball eyesore shrugged drugstore sapling disappear sixteen sixty
patient frontier bathtub stubborn waxen waxwork wigwam zipper zipline
zooplankton beehive beekeeper beefy lawless outlaw claw flaw draw straw
crawl brawl drawback skyline skyward cottage stagecoach advantage cobweb
website webcam wedding wedge whoever wholesale wonder wonderful busboy
haircut shortcut cutlery elephant fanfare fantastic refund funny
whatever thatch chatter shatter habitat renew newest newborn carpet
puppet trumpet teapot jackpot hotspot hundred tired bored shared reduce
rodeo product rubber scrub shrub seer foresee unseen sunset upset asset
summary summit assume consume sunshine sundae staple tapestry guitar
starlight listen often written bayou youthful
hearth heartfelt heartache heartland
`;

export const WORDS = new Set(
  (WORD_TEXT + ' ' + WORD_TEXT_2 + ' ' + WORD_TEXT_3).split(/\s+/).filter(Boolean),
);

// Seeds are always legal words too, even if the list above missed one.
for (const seed of SEEDS) WORDS.add(seed);
