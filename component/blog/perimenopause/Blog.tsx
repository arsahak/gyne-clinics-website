import BlogLayout from "../shared/BlogLayout";
import {
  CheckItem,
  CheckList,
  Conclusion,
  Intro,
  Section,
  Text,
} from "../shared/parts";
import { info } from "./info";

export default function Blog() {
  return (
    <BlogLayout info={info}>
      <Intro>
        <Text>
          Perimenopause – the transition to menopause – can be a challenging
          time for many women. Understanding what’s happening in your body and
          knowing that effective treatments are available can make this natural
          transition much more manageable. You don’t have to suffer in silence;
          help is available to improve your quality of life during this
          important life stage.
        </Text>
      </Intro>

      <Section number={1} title="What is Perimenopause?">
        <Text>
          Perimenopause is the transitional period before menopause when your
          ovaries gradually produce less estrogen. This typically begins in your
          40s but can start earlier.
        </Text>
        <CheckList>
          <CheckItem>
            Usually lasts 4-10 years before menopause
          </CheckItem>
          <CheckItem>
            Hormone levels fluctuate irregularly
          </CheckItem>
          <CheckItem>
            Can still become pregnant during this time
          </CheckItem>
          <CheckItem>
            Menopause is confirmed after 12 months without a period
          </CheckItem>
          <CheckItem>
            Average age of menopause in UK is 51
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={2} title="Common Symptoms of Perimenopause">
        <Text>
          Women experience perimenopause differently. Some have minimal symptoms
          while others find them significantly impact daily life:
        </Text>
        <CheckList>
          <CheckItem>
            Irregular Periods: Cycles become unpredictable – shorter, longer,
            heavier, or lighter
          </CheckItem>
          <CheckItem>
            Hot Flashes and Night Sweats: Sudden feelings of intense heat,
            particularly upper body
          </CheckItem>
          <CheckItem>
            Sleep Disturbances: Difficulty falling or staying asleep
          </CheckItem>
          <CheckItem>
            Mood Changes: Irritability, anxiety, depression, mood swings
          </CheckItem>
          <CheckItem>
            Vaginal Dryness: Reduced lubrication causing discomfort during sex
          </CheckItem>
          <CheckItem>
            Reduced Libido: Decreased interest in sexual activity
          </CheckItem>
          <CheckItem>
            Cognitive Changes: Brain fog, difficulty concentrating, memory
            lapses
          </CheckItem>
          <CheckItem>
            Physical Changes: Weight gain, joint pain, headaches
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={3} title="Hormone Replacement Therapy (HRT)">
        <Text>
          HRT is the most effective treatment for menopausal symptoms, replacing
          hormones your body no longer produces.
        </Text>
        <CheckList>
          <CheckItem>
            Types: Estrogen-only (for women without a uterus) or combined
            estrogen and progesterone
          </CheckItem>
          <CheckItem>
            Forms: Tablets, patches, gels, vaginal creams, or pessaries
          </CheckItem>
          <CheckItem>
            Benefits: Relieves hot flashes, night sweats, mood changes, and
            vaginal dryness
          </CheckItem>
          <CheckItem>
            Bone Protection: Reduces osteoporosis risk
          </CheckItem>
          <CheckItem>
            Heart Health: May reduce cardiovascular disease risk when started
            early
          </CheckItem>
          <CheckItem>
            Individualized: Dosage and type tailored to your needs
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={4} title="Understanding HRT Safety">
        <Text>
          Many women worry about HRT safety due to past media coverage. Current
          evidence shows:
        </Text>
        <CheckList>
          <CheckItem>
            Benefits outweigh risks for most women under 60
          </CheckItem>
          <CheckItem>
            Small increased breast cancer risk with combined HRT (less than
            daily alcohol consumption)
          </CheckItem>
          <CheckItem>
            Transdermal (patch/gel) HRT has no increased blood clot risk
          </CheckItem>
          <CheckItem>
            Regular monitoring ensures safe, effective treatment
          </CheckItem>
          <CheckItem>
            Can be used long-term if needed and appropriate
          </CheckItem>
          <CheckItem>
            Alternatives available for those with contraindications
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={5} title="Non-Hormonal Treatment Options">
        <Text>
          For women who can’t or prefer not to use HRT, effective alternatives
          exist:
        </Text>
        <CheckList>
          <CheckItem>
            Cognitive Behavioral Therapy (CBT): Proven effective for hot flashes
            and mood symptoms
          </CheckItem>
          <CheckItem>
            Antidepressants: Low-dose SSRIs can reduce hot flashes
          </CheckItem>
          <CheckItem>
            Vaginal Moisturizers and Lubricants: For vaginal dryness
          </CheckItem>
          <CheckItem>
            Lifestyle Modifications: Exercise, stress management, healthy diet
          </CheckItem>
          <CheckItem>
            Complementary Therapies: Acupuncture, yoga, mindfulness
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={6} title="Lifestyle Strategies for Managing Symptoms">
        <Text>
          Alongside medical treatments, lifestyle changes can significantly
          improve symptoms:
        </Text>
        <CheckList>
          <CheckItem>
            Regular Exercise: 30 minutes daily reduces symptoms and improves
            mood
          </CheckItem>
          <CheckItem>
            Healthy Diet: Mediterranean-style diet rich in fruits, vegetables,
            whole grains
          </CheckItem>
          <CheckItem>
            Weight Management: Maintaining healthy weight reduces symptoms
          </CheckItem>
          <CheckItem>
            Stress Reduction: Meditation, yoga, deep breathing exercises
          </CheckItem>
          <CheckItem>
            Sleep Hygiene: Cool bedroom, regular sleep schedule, avoid caffeine
            late
          </CheckItem>
          <CheckItem>
            Avoid Triggers: Spicy foods, alcohol, caffeine can worsen hot
            flashes
          </CheckItem>
          <CheckItem>
            Stay Hydrated: Drink plenty of water throughout the day
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={7} title="When to Seek Help">
        <Text>
          Don’t wait until symptoms become unbearable. Consult a specialist if:
        </Text>
        <CheckList>
          <CheckItem>
            Symptoms significantly impact your quality of life
          </CheckItem>
          <CheckItem>
            You’re struggling with mood changes or anxiety
          </CheckItem>
          <CheckItem>
            Sleep disturbances are affecting your daily function
          </CheckItem>
          <CheckItem>
            You’re considering HRT and want expert guidance
          </CheckItem>
          <CheckItem>
            Your current treatment isn’t providing adequate relief
          </CheckItem>
          <CheckItem>
            You have questions about menopause and your health
          </CheckItem>
        </CheckList>
      </Section>

      <Conclusion>
        Perimenopause is a natural life transition, but that doesn’t mean you
        have to suffer through it. At GyneClinics, our menopause specialists
        provide evidence-based, personalized care to help you navigate this
        stage with confidence. Whether you choose HRT, alternative treatments,
        or a combination approach, we’ll support you every step of the way. Book
        a consultation today to discuss how we can help you thrive during
        perimenopause and beyond.
      </Conclusion>
    </BlogLayout>
  );
}
