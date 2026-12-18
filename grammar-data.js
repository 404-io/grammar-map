// Original summaries based on the two user-provided tables of contents.
// Format: two-space indentation; id|label|definition|example / note|book reference
const GRAMMAR = `root|英文法|単語の種類、文の骨格、動詞の形、句・節と構文を一つの体系として理解する。|品詞 → 文の要素 → 句・節 → 文型・構文
  parts|品詞|単語の文法的な種類。名詞・動詞・形容詞・副詞を中心に、限定詞や接続詞などが文を組み立てる。
    noun|名詞|人・物・場所・出来事・概念を表し、主語・目的語・補語などになる。|book / Japan / knowledge|発展 Ch.7 p.273・中学 P1 Ch.2 p.40
      count|可算名詞|個体として数えられる名詞。単数か複数かを区別する。|a book / two books
        plural|複数形|原則として -s / -es を付ける。子音＋y は -ies、語尾によっては不規則変化。|books / cities / children / mice
        same|単複同形・複数形が基本|sheep などは単複同形。scissors などは通常複数形で使う。|a sheep / two sheep / a pair of scissors
        generic|総称用法|ある種類全体を表す。複数無冠詞、a＋単数、the＋単数などが文脈に応じて使われる。|Dogs are mammals.
      mass|不可算名詞|普通は個数では数えない名詞。物質・抽象概念・ひとまとまりの概念など。|water / information / furniture
        measure|不可算名詞の数え方|単位・容器・量を表す可算名詞を用いる。|two pieces of information
        shift|可算・不可算の転換|同じ語でも意味によって個体・種類・量の扱いが変わる。|coffee / two coffees
      kinds|意味による名詞分類|普通、固有、集合、物質、抽象は意味による分類。可算・不可算とは別の軸。
        proper|固有名詞|特定の人・場所・組織等の名前。通常は無冠詞だが例外もある。|Japan / the United States
        collective|集合名詞|複数の構成員を一つの集団として表す。単複の扱いは語・文脈・英米差に依存。|family / team / people
        abstract|物質・抽象名詞|物質や目に見えない概念を表す。不可算で使われやすいが必ずしもそうではない。|gold / love / an idea
        institutional|制度・目的としての名詞|school、bed、church などが本来の制度・目的を表すとき無冠詞になる場合がある。|go to school / go to the school
      possessive|名詞の所有格|名詞に 's または ' を付け、所有・所属・関連を表す。単独で所有物も指せる。|my sister's book / my sister's
    determiner|冠詞・限定詞|名詞がどの範囲・数量・対象を指すかを限定する。伝統文法では一部を形容詞に含める。|the book / my book / some books|発展 Ch.6 p.261・Ch.9 p.333・中学 P1 Ch.1,4
      article|冠詞|名詞の特定性と数を表す限定詞。a/an・the・無冠詞を区別する。
        definite|定冠詞 the|聞き手が対象を特定できるという共通認識を示す。複数・不可算にも使用。|the book / the books / the water
        indefinite|不定冠詞 a / an|単数可算名詞の一つを特定せず導入する。an は母音の音の前に使う。|a university / an hour
        zeroarticle|無冠詞・固有名詞と冠詞|複数や不可算の総称、固有名詞などは無冠詞が基本。固有名詞も意味によって冠詞を取る。|Music is universal. / a Picasso
      possessdet|所有限定詞|誰のもの・誰に関係するものかを示す。所有代名詞とは異なり名詞を伴う。|my / your / his / her / its / our / their
      demonstrdet|指示限定詞|近さ・遠さ・既出の対象などを指定する。|this book / those books
      quant|数量詞・数量形容詞|数や量の大小・範囲を表す。可算・不可算との相性に注意。
        many|many / much|many は可算複数、much は不可算名詞。|many books / much time
        few|few / a few・little / a little|few/little は不足、a few/a little は少しあるという方向。|a few friends / a little water
        alot|a lot of / lots of|可算複数・不可算の両方に用いる。|a lot of people / a lot of time
        some|some / any|some は不特定の存在・量、any は任意や疑問・否定の不特定な対象。|some water / any questions
        every|each / every / either / neither|each/every は個々、either は二者の一方、neither はどちらでもない。名詞を伴う場合は原則単数。|each student / neither answer
        both|both / all / most|both は両方、all は全体、most は大部分。almost は副詞。|most students / almost all students
        number|number を使う表現|a number of＋複数名詞は複数扱い、the number of は数そのものを指し原則単数。|A number of people are here. / The number is rising.
      numeral|数詞|基数は数量、序数は順序を示す。|one / two / first / second
    pronoun|代名詞|名詞相当の表現として人・物・内容を指す。|I / she / it / someone|発展 Ch.8 p.301・中学 P1 Ch.3 p.58
      personal|人称代名詞・格|主格は主語、目的格は目的語、所有格は名詞を限定する。|I / my / me / mine
        weak|弱形・短縮形・語順|発話で無強勢の代名詞は弱く発音される。人称の並びはyou and Iなどの慣用がある。|its（所有） / it's（it is / it has）
        genericpron|総称の you / we / they|不特定の一般の人々を表す。weは話し手を含み、theyは含まない傾向。|You never know.
      possesspron|所有代名詞|名詞を伴わず「～のもの」を指す。|mine / yours / hers / a friend of mine
      reflexive|再帰代名詞|主語と同じ対象を指す再帰用法と、本人・自身を強調する用法。|myself / herself / by yourself
      it|it の用法|既出の対象、天気や時間、後続の真主語・真目的語などを受ける。
        itnormal|通常・非人称の it|既出の物や事柄を指す。また天気・時間・距離などでは特定の対象を指さない。|It is raining.
        dummyit|仮主語・仮目的語の it|後方に真の主語・目的語となる不定詞や節を置く。|It is hard to explain. / I find it easy to read.
      demonstr|指示代名詞|近い・遠い対象や前の発言を指す。|this / that / these / those
      indefinitepron|不定代名詞|不特定の人・物・数量を表す。|someone / anything / one
        one|it / one / that|it は同一物、one は同種の一つ、that は特定の比較対象などを指す。|I need a pen. Do you have one?
        other|another / the other|another は別の一つ、the other は特定できる残りの一つ。|one ... the other
        others|others / the others|others はその他のもの、the others は特定範囲の残り全体。|Some left. Others stayed.
        partof|部分の of・数量代名詞|some of、most of、both of など。動詞の数は数量や後続名詞の性質に注意。|Most of the work is done. / Most of the students are here.
      reciprocal|相互代名詞|互いに、という関係を表す。|each other / one another
    adjective|形容詞|名詞の性質・状態などを表す。名詞の修飾または補語になる。|a quiet room / The room is quiet.|発展 Ch.9 p.333・中学 P1 Ch.4 p.97
      attr|限定用法|名詞を直接修飾する。原則前置だが後置もある。|a beautiful flower / something cold
      pred|叙述用法|補語として主語・目的語の性質や状態を説明する。|She is happy. / Keep it clean.
      adjposition|位置・用法の制約|前置専用・叙述専用の形容詞や、人を主語にしにくい形容詞がある。|an asleep child は通常不可 / It is possible that ...
      adjorder|形容詞の順番|意見・大きさ・年齢・色・由来・材質などの慣用的な順序。|a lovely small old wooden box
      adjderived|品詞変化・複合形容詞|ハイフンで複数語を修飾語にする。the＋形容詞で人々などを表す場合もある。|a five-year-old child / the rich
      adjmeaning|意味の識別・コロケーション|語尾や語の組み合わせによる意味の違いを理解する。|forgetful / forgettable / heavy rain
      emotionaladj|感情・判断形容詞|感情や必要性・判断を表し、that節や不定詞を伴うことがある。|glad / necessary / important
    adverb|副詞|動詞・形容詞・副詞・文全体などを修飾する。|quickly / very / fortunately|発展 Ch.10 p.369・中学 P1 Ch.5 p.116
      advtypes|意味による分類|様態・程度・頻度・時・場所・限定・強調・文副詞など。|slowly / very / often / now / here / only / probably
      advform|語尾と品詞の判別|-ly は副詞に多いが、friendlyは形容詞。fast、hardなどは形容詞・副詞の両方。|hard / hardly / late / lately
      adverbnoun|名詞と副詞の違い|場所・時を直接表す副詞には通常前置詞が不要。名詞は前置詞を伴うことがある。|go home / go to school
      advposition|副詞の位置|程度副詞は修飾対象の前、様態副詞は動詞句の後などが基本。意味・焦点・語法により変わる。
        enough|enough|形容詞・副詞の後に置く。名詞の前では限定詞的に働く。|old enough / enough time
        frequency|頻度の副詞|普通は一般動詞の前、be動詞の後。助動詞がある場合は通常その後。|I often study. / She is always kind.
        advspecial|特殊語順・熟語の位置|only、evenなどの焦点や、句動詞の語順、特殊な位置を取る副詞に注意。|Only I knew. / I only knew the answer.
      advconfuse|紛らわしい副詞|近い形・意味でも品詞や用法が異なる。|near / nearly / most / almost / too / so / very
      almost|almost の用法|「ほとんど・もう少しで」。名詞を直接限定せず、数量詞・形容詞・動詞などを修飾。|almost all students / almost finished
      advspecialuse|強調・限定・同格的用法|場所・時を示す語を強調・限定・補足する場合など。|right here / only yesterday / here in Japan
      conjunctadv|接続副詞|文の論理関係を示す副詞。接続詞ではないため文をコンマだけで結ばない。|however / therefore / moreover
    prep|前置詞|名詞相当表現と組み、場所・方向・時間・手段などの関係を作る。|in the room / after eating|発展 Ch.19 p.645・中学 P5 Ch.5 p.513
      prepcore|主要前置詞|中心イメージをもとに派生する用法を理解する。
        at|at|点・特定の地点や時刻。|at the station / at five
        by|by|近接・手段・期限・動作主。|by train / by Friday
        for|for|目的・対象・期間・交換。|for you / for two hours
        from|from|起点・出所・分離。|from Japan
        in|in|内部・範囲・期間。|in a box / in June
        of|of|部分・所属・内容・関連。|a glass of water
        on|on|接触・支持・継続・日付。|on the table / on Monday
        to|to|方向・到達点・対象。|go to Tokyo / give it to me
        with|with|同伴・付随・手段。|with my friend / with a pen
      prepother|その他の前置詞|主要語と中心イメージを比較する。
        about|about / over / under|周辺・話題／上・覆う／下・管理など。|about music / over the bridge / under the table
        against|against / beyond / behind|対向・接触／範囲の外／後方。|against the wall / beyond the sea / behind the door
        before|before / after|時間・順序の前後。接続詞等にもなる。|before lunch / after school
        across|through / across|内部を通り抜ける／面や幅を横切る。|through the tunnel / across the road
        between|between / among|区別できる対象間／集合の中。betweenは二つに限定されない。|between the houses / among friends
        beside|beside / besides|～の横に／～に加えて。|beside the bed / besides English
        during|during / while|during は前置詞、while は従属接続詞。|during the movie / while I watched
      prepphrase|複合前置詞|複数語を一体として前置詞のように使う。|because of / due to / in spite of
    conjunction|接続詞|語・句・節などをつないで意味や文法上の関係を作る。|and / because / that|発展 Ch.3 p.95・中学 P3 Ch.3 p.283
      coord|等位接続詞|対等な文法要素を並列・対比・選択などで結ぶ。|and / but / or / nor / for / so / yet
        coordpairs|相関接続表現|対応する二つの表現で同じ文法的役割の要素を結ぶ。|both A and B / either A or B / neither A nor B / not only A but also B
        coordreading|並列構造の見抜き方|A, B and C や長い並列では対応する品詞・構造を探す。|a book, a pen and a notebook
      subord|従属接続詞|主節に従属する節を作る。前置詞と異なり基本的に節を導く。
        timecond|時・条件|when、while、before、after、until、if、unlessなど。|I'll call when I arrive.
        reasoncon|理由・譲歩・目的・結果|because、since、as、although、even if、so thatなど。|I stayed because it rained.
        nuancedcon|接続詞の細かな区別|as long asは条件、as far asは範囲、in caseは備え、unlessは例外条件。|Take an umbrella in case it rains.
        lefttoright|接続詞と読み順|節を主節の前後に置く。asなどは文脈で理由・時間等を見分け、前から関係を捉える。|As I was leaving, she called.
      nouncon|名詞節を導く接続詞|that は内容を、if/whether は間接的なYes/Noの疑問を表す。|I know that he left. / I wonder whether he left.
      that|that の多機能性|接続詞・指示詞・関係代名詞・強調構文の標識などを構造で識別する。|that book / I know that ... / the book that I read
    interjection|間投詞|感情・反応を独立して表す品詞。2冊では独立章ではない。|Oh! / Wow!
  skeleton|文の骨格|品詞と文の要素を区別し、動詞が要求する構造を捉える。|S・V・O・C・M|発展 Ch.11 p.407・中学 P3 Ch.1 p.214
    elements|文の要素|単語の種類ではなく、文中の役割を指す。
      subject|S 主語|文が何について述べるかを示す。多くは名詞相当表現。|The student studies.
      predicate|V 述語動詞|主語の動作・状態を述べる中心。助動詞を含む場合もある。|She can swim.
      object|O 目的語|他動詞の対象など。名詞相当表現が担う。|I read books.
      complement|C 補語|主語または目的語の性質・状態・内容を補う。名詞・形容詞相当表現など。|She became a teacher. / Keep it clean.
      modifier|M 修飾語|名詞や動詞句などに時間・場所・性質などの情報を付け足す。|He walks slowly.
    order|語順・主語と動詞の一致|英語は語順で役割が決まる。主語の人称・数と定形動詞を一致させる。|She studies. / They study.
    valency|自動詞・他動詞|自動詞は直接目的語を取らず、他動詞は取る。同じ語でも用法で異なる。|lie / lay; rise / raise
    patterns|5文型|動詞が要求する要素を基準に文を分析する学校英文法の枠組み。
      sv|SV（M） 第1文型|自動詞で動作・存在などを述べる。場所等のMを伴うことが多い。|Birds fly.
      svc|SVC 第2文型|CがSの性質・状態・身元を述べる。be、become、seem、lookなど。|She looks tired.
      svo|SVO 第3文型|動詞が目的語Oを直接取る。|I love music.
      svoo|SVOO 第4文型|二つの目的語を取る。授与・移動・伝達・負担など。
        givebuy|give型・buy型|人に物を渡す→to、人のために物を用意→for の形と対応する場合がある。|She gave me a book. / She gave a book to me.
        takeverb|take型・その他|take、cost、tellなどは時間・費用・情報など二つの対象を取る。|It takes me ten minutes.
      svoc|SVOC 第5文型|CがOの状態・動作・身元を述べる。OとCの間に小さな主述関係がある。
        causative|使役動詞|make / let / have などは人に動作をさせる。原形不定詞などを取る。|She made me laugh.
        perception|知覚動詞|see / hear / feel などは対象の動作を知覚する。原形・分詞などを取る。|I saw him run. / I saw him running.
        keepget|keep / leave / get|目的語をある状態・動作に保つ、放置する、変化させる。|Keep the door closed.
        nameverb|命名・希望系|call / name / want など、目的語と補語の関係を作る。|They named him Alex.
        objinf|SV＋人＋to不定詞|tell / ask / want / would likeなどがOに動作・希望・要求を結び付ける。|I asked her to come.
        help|help の語法|人＋原形またはto不定詞を伴うことができる。|Help me (to) learn.
        regard|regard 型・as|AをBとみなす構造。asを用いる動詞など。|I regard him as a friend.
        svocread|SVOCの読み方|OとCの関係を先に把握し、自然な日本語にする。未知の動詞も文型が意味推定を助ける。
  verbs|動詞の文法|動詞の活用・時制・相・態・法・助動詞を組み合わせる。
    verbkind|動詞の種類と活用|本動詞と助動詞、動作と状態、定形と非定形を区別する。|発展 Ch.1,5,11・中学 P2 Ch.1–3
      beverb|be動詞|本動詞として存在・同定・状態を表す。助動詞として進行・受動も作る。|am / is / are / was / were
      lexical|一般動詞・本動詞|文の中心となる動作や状態。have / do は本動詞にも助動詞にもなる。|study / know / have
      actionstate|動作動詞・状態動詞|動作・変化と、認識・所有などの状態。進行形との相性が異なる。|run / know / own
      inflect|動詞の活用|原形・三単現・過去形・現在分詞形・過去分詞形。規則変化と不規則変化。|go / goes / went / going / gone
    tense|時制|出来事を基準となる時点と結び付ける。未来はwillなどで表す。|発展 Ch.1 p.41・中学 P2 Ch.1–3
      present|現在形|習慣・一般的事実・現在の状態。予定表・物語などの発展用法もある。|She studies every day.
      past|過去形|過去の出来事・状態。心理的距離を表す仮定法にも用いられる。|I went yesterday.
      future|未来表現|will、be going to、予定を表す進行形などで未来を表す。|I'm meeting her tomorrow.
      sequence|時制の一致|主節が過去のとき従属節の時制を後退させる場合がある。不変の事実などは例外。|She said she was tired.
      timepresent|時・条件副詞節の現在形|未来の出来事でも時・条件の副詞節内では現在形が基本。名詞節とは異なる。|I'll call when I arrive. / I don't know when he will arrive.
    aspect|相（アスペクト）|出来事の捉え方。単純・進行・完了・完了進行。
      progressive|進行形 be＋-ing|出来事を進行中・途中として捉える。現在・過去・未来の進行形がある。|発展 Ch.1 p.53・中学 P2 Ch.3 p.164
        progforms|現在・過去・未来進行形|基準となる時に進行中の状態。|is studying / was studying / will be studying
        progspecial|状態動詞・あえて進行形|状態動詞は通常進行形にしにくいが、一時的・動的な意味で使うことがある。|I know him. / I'm thinking about it.
        progplan|予定の進行形|手配・予定がある未来を進行形で表す。|I'm leaving tomorrow.
      perfect|完了形 have＋p.p.|基準時までの出来事とのつながりを表す。継続・経験・完了結果の三用法。|発展 Ch.2 p.67・中学 P4 Ch.3 p.390
        presentperfect|現在完了|現在を基準にする。since/for/ever/yetなどと関連。|I have lived here for years.
        pastperfect|過去完了|過去の基準時より前の経験・継続・完了等。|I had left before he arrived.
        futureperfect|未来完了|未来の基準時までの経験・継続・完了等。|I will have finished by noon.
        perfectlimits|完了形と時を表す語|現在完了と終了した過去の時点を示すyesterday等は通常併用しない。|since yesterday は可能
        beengone|have been to / have gone to|行った経験や往復済みと、行ってまだ戻っていない状態を区別。|She has been to London. / She has gone to London.
        elapsed|時間経過・完了形の慣用表現|出来事からの経過期間、状態の継続などを表す。|It has been two years since ...
      perfectprog|完了進行形 have been -ing|完了と進行を組み、基準時まで続く動作や直前までの動作を示す。|I have been studying for an hour.
    auxiliary|助動詞|動詞の意味・文法を補う。基本助動詞be/have/doと法助動詞を区別。|発展 Ch.5 p.193・中学 P3 Ch.2 p.238
      auxprimary|基本助動詞|beは進行・受動、haveは完了、doは疑問・否定・強調。|Do you know? / I do know.
      modal|法助動詞|可能・許可・義務・意志・推量などを表す。原則として直後は原形。
        will|will / would|willは意志・予測、wouldは仮定・丁寧さ・過去の習慣など。|Will you help? / Would you mind?
        can|can / could|能力・許可・可能性。couldは過去の能力や控えめな依頼・可能性。|Can I go? / Could you help?
        may|may / might|許可・可能性。mightは控えめな推量など。|It may rain. / It might rain.
        must|must|義務・強い推定。must notは禁止。|You must go. / It must be true.
        shall|shall / should|shallは提案・規定等、shouldは忠告・当然・予測など。|Shall we go? / You should rest.
        needdare|need / dare|必要・あえて行うという意味。一般動詞と助動詞的用法がある。|You needn't worry. / How dare you?
      semimodal|助動詞相当表現|法助動詞に近い意味を表す複数語など。
        able|be able to|能力・実現可能性。時制や完了形などにも組み込める。|I was able to finish.
        goingto|will / be going to|意志・予測と、事前の意図・現在の兆候などの違い。|I'll help. / I'm going to study.
        haveto|must / have to|義務・必要性。don't have toは不要、must notは禁止。|I have to go.
        usedto|would / used to|過去の反復的行動・過去の状態。wouldは通常状態には使わない。|I used to live here.
        better|had better / ought to|強い忠告・警告／義務・望ましいこと。|You had better not go.
      shouldspecial|should の特殊用法|提案・要求・必要性を表す節や感情・判断を表す節。原形を用いる仮定法現在とも関連。|I suggest that he (should) go.
      mayidiom|助動詞の慣用表現|may well、may as wellなど文脈に応じた表現。|You may as well try.
      modalperfect|助動詞＋have p.p.|過去の出来事について推量・後悔・可能性・仮定等を表す。過去形でも単純過去とは限らない。|must have done / should have done / might have done
      auxsound|短縮形・弱形|助動詞＋have等は発話で短縮されやすい。|could've / would've / shouldn't have
    voice|態（能動・受動）|動作主と動作を受ける側のどちらを主語にするか。|発展 Ch.20 p.693・中学 P4 Ch.5 p.436
      active|能動態|通常は動作の行い手を主語にする。|Someone opened the door.
      passive|受動態 be＋p.p.|目的語などを主語の位置に移し、動作主を省略・後置できる。|The door was opened.
        passforms|受動態の形の組み合わせ|時制・進行・完了・助動詞と組み合わせる。|is being built / has been built / will be built
        passpurpose|受動態を使う理由|動作主が不明・不要、または話題や情報の順番を変えたい。by以外の前置詞を伴う慣用もある。
        passpatterns|SVOO・SVOC・熟語動詞の受動態|目的語を主語にし、補語や動詞と一体の前置詞を維持する。|He was given a book. / She was looked after.
        passquestion|疑問詞・否定と受動態|be等の助動詞を中心に語順やnotを処理する。|What is this called?
        passstate|動作・状態・get受動態|be p.p.は動作と結果状態の両方を表し得る。get p.p.は変化を示す場合が多い。|The window is broken. / He got injured.
        passsay|think / say・特殊な受動態|It is said that... や S is said to... などの構造。|He is said to be kind.
        passemotion|感情表現と過去分詞|感情を経験する側を主語にする過去分詞由来の形容詞など。|I'm interested in music.
    mood|法・仮定法|事実、命令、現実から距離を置いた仮定・願望など。|発展 Ch.4 p.159・中学 P5 Ch.4 p.505
      indicative|直説法|現実の事実・可能性などとして述べる。
      subjpresent|仮定法現在|要求・提案・必要性などに伴うthat節で動詞原形を用いる。|They demanded that he leave.
      subjp|仮定法過去|現在の非現実的な仮定など。if節は過去形、主節はwould等＋原形。|If I were you, I would go.
      subjpastperfect|仮定法過去完了|過去の事実と異なる仮定。if節had p.p.、主節would等＋have p.p.。|If I had known, I would have helped.
      mixed|混合仮定法|過去の条件と現在の結果など、異なる時間を組み合わせる。|If I had slept, I would feel better now.
      subjfuture|未来の仮定|if ... should / were to ... など、将来の可能性を距離を置いて想定する。|If he were to come, ...
      subjwithout|if省略・if節のない仮定法|倒置や文脈・withoutなどから仮定を表す。|Had I known, ... / Without your help, ...
      wish|I wish / as if・慣用表現|現実と異なる願望、まるで～のように、提案や慣用句など。|I wish I could fly. / as if he knew everything
  nonfinite|準動詞|動詞の性質を保ちつつ定形動詞ではない形式。名詞・形容詞・副詞相当の働きなどをする。
    infinitive|不定詞|to＋動詞原形または原形不定詞。名詞・形容詞・副詞相当の働きをする。|to study / study|発展 Ch.12 p.461・中学 P4 Ch.1 p.338
      infnoun|名詞的用法|S・O・Cなどに入る。「～すること」と訳せる場合が多い。|To learn is fun. / I want to learn.
      infadj|形容詞的用法|名詞を後ろから説明。意味関係は文脈による。|something cold to drink / a pen to write with
      infadv|副詞的用法|動詞・形容詞・文などを修飾し、目的・結果・理由などを表す。
        purposeinf|目的|～するために。文頭でも用いる。|I study to pass the exam.
        resultinf|結果|動作の結果やその後の出来事。|He grew up to be a doctor.
        reasoninf|理由・判断の根拠|感情の原因、人物への評価・判断の根拠など。|I'm glad to see you. / You are kind to help.
        idiominf|熟語・構文|too ～ to、enough to、in order to、so as to、so ～ as toを区別。|too tired to walk / so kind as to help
      infvariation|不定詞のバリエーション|動詞の形・時の関係・態・主語などを組み合わせる。
        bareinf|原形不定詞|toを用いない原形。法助動詞・使役・知覚動詞の後など。|Let me go.
        infsubject|意味上の主語|for＋名詞＋to do。人に対する評価ではofを使う場合がある。|for him to go / kind of you to help
        infnegative|否定・分離不定詞|否定はnot to。toと原形の間に副詞を置くこともできる。|not to go / to fully understand
        infperfect|完了不定詞|to have p.p.で基準時以前の出来事などを示す。|He seems to have left.
        infprogressive|進行・受動の不定詞|to be doing / to be done。進行中・受動の関係を表す。|seem to be sleeping / need to be repaired
        infellipsis|代不定詞|文脈から明らかな動詞以下を省略しtoだけ残す。|I'd love to.
      inforientation|toの方向性・動詞の語法|前置詞toと不定詞toを区別。不定詞は意図・未来志向を示す傾向があるが一律ではない。|want to learn / look forward to learning
      beto|be to構文|予定・義務・可能性・運命などを文脈に応じて表す。|You are to report at nine.
    gerund|動名詞|動詞の-ing形が名詞相当の働きをする。|Studying is fun.|発展 Ch.13 p.517・中学 P4 Ch.2 p.370
      gerundroles|S・O・C・前置詞の目的語|主語や補語・動詞および前置詞の目的語として使う。|I enjoy studying. / I'm good at cooking.
      gerundforms|動名詞のバリエーション|否定、完了、受動、意味上の主語。|not doing / having done / being done / his coming
      tovsing|目的語のtoと-ing|動詞の語法により一方または両方を取る。傾向のイメージだけでは判定できない。
        toverbs|to不定詞を取る動詞|意志や計画などを表すwant / decide / hopeなど。|I decided to go.
        ingverbs|動名詞を取る動詞|反復・中断・回避・経験などと関係するenjoy / finish / avoidなど。|She avoided answering.
        bothverbs|両方可能な動詞・意味の違い|likeなどは両方可能な場合がある。remember / forget / regret / try / stop は後続形式によって意味が変わる場合がある。|remember to call / remember calling
      gerundidiom|動名詞の慣用表現|前置詞＋-ingや特定の文法構造を含む表現。|look forward to doing / feel like doing / be worth doing
    participle|分詞|動詞由来の形式。形容詞的に働くほか、進行・完了・受動を作る。||発展 Ch.14 p.543・中学 P5 Ch.1 p.456
      presentpart|現在分詞 -ing|形容詞的用法では能動・進行などの関係を示す。進行形にも使う。|a sleeping cat / the cat is sleeping
      pastpart|過去分詞 p.p.|形容詞的用法では受動・結果・完了など。完了形・受動態にも使う。過去を直接示すとは限らない。|a broken glass / a retired teacher
      partposition|前置・後置修飾|単独の分詞は前置、目的語や修飾語を伴う分詞句は後置されることが多い。補語にもなる。|a running boy / the boy running in the park
      partcontrast|能動・受動の判別|修飾する名詞が動作を行うか受けるか、結果状態かを考える。|boiling water / boiled water
      emotionpart|感情動詞の分詞化|-ingは感情を起こす性質、-ed等は感情を経験する状態を表すことが多い。|interesting / interested / exciting / excited
    participial|分詞構文|分詞を中心とするまとまりが主節に副詞的情報を加える。||発展 Ch.15 p.559
      partorigin|成り立ち・-ing用法識別|動名詞は名詞、分詞の修飾は形容詞、分詞構文は主節への補足情報。意味上の主語は通常主節主語と共通。|Walking home, I met her.
      partmeaning|意味|時・理由・条件・譲歩・付帯状況・結果など。文脈から決める。|Feeling tired, I went home.
      partvar|否定・完了・独立分詞構文|not doing、having done、主節とは異なる意味上の主語を伴う形式。|Having finished, she left. / Weather permitting, ...
      partidiom|慣用的分詞構文|定型化し、主節主語と一致しない場合もある。|generally speaking / judging from
  clauses|句・節・関係詞|文の構成単位を組み合わせ、名詞・形容詞・副詞相当の働きを作る。
    phrase|句|単語のまとまり。学校文法では主語＋定形動詞の構造を持たないものを基本とする。
      nounphrase|名詞句・名詞相当の句|中心が名詞の句や不定詞・動名詞など名詞的に働く表現。|a very good book / to read books
      adjphrase|形容詞相当の句|形容詞句・分詞句・前置詞句・不定詞などで名詞を説明。|full of hope / on the desk
      advphrase|副詞相当の句|副詞句・前置詞句・不定詞・分詞構文などが情報を補う。|in the morning / to learn more
      pphrase|前置詞句|前置詞＋名詞相当表現。形容詞的・副詞的役割や補語等になる。|the book on the desk / walk in the park
    clause|節|主語と述語を中心とするまとまり。定形節・非定形節もある。
      mainclause|主節・等位節|文の主要部。等位接続詞は対等な節などを結ぶ。|I studied, and she read.
      subordinate|従属節|別の節に組み込まれる節。名詞節・形容詞節・副詞節など。
      nounclause|名詞節|S・O・Cなどに入る名詞相当の節。that、if/whether、疑問詞、what節など。|I know that he left.
        thatclause|接続詞that・省略|内容を表す節。動詞の目的語などでthatを省略できる場合がある。|I think (that) he is right.
        thatroles|that節の文中の役割|S、O、C、SVOOの第二目的語、仮主語の真主語、形容詞の補部など。|The point is that we tried. / Tell me that you agree.
        appthat|同格のthat|名詞の内容を節で説明。節内に名詞の抜けがない点が関係代名詞thatと異なる。|the fact that he left
        prepthat|前置詞＋that節の特殊形|通常の前置詞はthat内容節を直接取りにくい。一部の特殊表現で見られる。|except that / in that
        whether|if / whether の名詞節|～かどうかを表す。whetherは前置詞の後やto不定詞の前などにも使える。|I wonder if he will come. / whether to go
        embedded|間接疑問文|疑問詞・whetherなどを伴う節を組み込む。普通は疑問倒置しない。|Do you know where she lives?
      adjclause|形容詞節|名詞などを説明する関係詞節。|the book that I bought
      advclause|副詞節|主節の時・条件・理由・譲歩・結果などを補足する。
        advthat|副詞節としてのthat|目的・結果を表すso that、程度＋結果のso ～ that ...など。形容詞後のthat節は補部とされることもある。|so tired that I slept / speak slowly so that I can understand
        socontrast|so ～ that と so that|前者は程度と結果、後者は目的または結果。|It was so cold that ... / I left early so that ...
        ellipssbe|従属節の主語＋be省略|主節と同じ主語など、条件を満たす場合に主語＋beを省略する。|When (you are) ready, call me.
        clausecontrast|副詞節・名詞節と時制|when / ifが副詞節を導く場合と名詞節を導く場合で未来表現の扱いが異なる。|I'll ask if he comes. / I'll ask if he will come.
    interrogative|疑問詞|質問するための語。品詞・機能によって代名詞・限定詞・副詞に分類。||発展 Ch.18 p.613・中学 P2 Ch.4 p.175
      intpron|疑問代名詞|人・物・選択肢・所有などの名詞相当情報を尋ねる。|who / whom / what / which / whose
      intdet|疑問形容詞・限定詞|名詞を伴って選択・種類・所有を尋ねる。|what book / which train / whose bag
      intadv|疑問副詞|時間・場所・理由・方法や程度を尋ねる。|when / where / why / how
        how|単独のhow・how＋形容詞/副詞|方法・状態・程度・数量などを尋ねる。|How are you? / How far? / How many?
      questioninf|疑問詞＋to不定詞|何を、どこで、どうすべきかなどを名詞相当のまとまりにする。|I know what to do. / which book to read
    relative|関係詞|節を導き、先行詞と結び付けたり、名詞・副詞相当の節を作ったりする。||発展 Ch.22 p.774・中学 P5 Ch.2 p.470
      relpron|関係代名詞|節を導きながら節内で主語・目的語などの役割も持つ。|the man who lives here
        relsubject|主格|関係詞が従属節の主語を担う。|the dog which barked
        relobject|目的格|関係詞が動詞や前置詞の目的語を担う。省略できる場合がある。|the book (that) I read
        relpos|所有格 whose|名詞の所有・所属関係を示す。人以外にも使える。|the girl whose bag is red
        relcomp|補格・特殊なwhich|節内の補語などに対応する関係詞。|He is not the man (that) he was.
        relthat|関係代名詞that|人・物の制限用法で使える。前置詞直後・非制限用法では通常使わない。|the book that I read
        relprep|前置詞＋関係代名詞|前置詞の目的語を関係詞にし、前置詞を前または後ろに置く。|the person to whom I spoke
      reladv|関係副詞|節内の時間・場所・理由などの副詞的役割を持つ。|the place where I live
        reladvwords|when / where / why / how|時・場所・理由など。howはthe wayと通常併用しない。|the day when we met / the reason why he left
        relidentify|関係代名詞と関係副詞の判別|節内で名詞相当の要素が不足するか、副詞的な情報を補うかを見る。|the place which I visited / the place where I stayed
      reluse|制限・非制限・先行詞|節が対象を限定するか、補足説明するか。
        restrict|制限用法|先行詞の範囲を絞る。通常コンマなし。|students who study
        nonrestrict|非制限用法|先行詞に補足。コンマで区切り、固有名詞や前文全体を受ける場合もある。|Tokyo, which is in Japan, ...
        relseparate|先行詞の分離・訳し方|関係詞節が先行詞から離れる場合がある。対応する名詞と節内の役割を確認する。
        reladvanced|関係詞の発展形|名詞＋前置詞＋関係代名詞、前置詞＋名詞＋前置詞＋関係代名詞、関係詞＋to、二重限定・特定構造での短縮。|a tool with which to write
      what|関係代名詞what|先行詞を含み「～するもの・こと」を表す名詞節を作る。that節とは節内部の構造が違う。|What I need is time.
        whatprep|前置詞＋what・慣用表現|名詞節全体を前置詞の目的語にする。what is called等もある。|think about what you need
      compoundrel|複合関係詞 -ever|不特定の対象を表す名詞節や譲歩的な副詞節などを作る。
        whatev|whoever / whatever / whichever|誰でも・何でも・どちらでも。名詞節、または「誰が～しても」等の副詞節。|Take whatever you like.
        wherev|wherever / whenever / however|場所・時・方法や程度など。「どこで・いつ・どのように～しても」。|However hard you try, ...
        evercontrast|複合関係詞の分解・however|名詞節ではanyone whoなど、譲歩ではno matter ...に相当する場合。接続副詞howeverと区別。|however = どんなに / しかし
      reldet|関係形容詞・複合関係形容詞|関係詞が名詞を伴い、その名詞を限定する。what / which / whatever / whicheverなど。|Take whatever books you need.
      quasirel|疑似関係代名詞|as / than / but の関係詞に似た特殊な用法。|Such people as know him ...
  forms|文の種類・変形|肯定・否定・疑問・命令・感嘆・存在構文などを文の構造から理解する。
    declarative|平叙文・肯定文|動作や状態、事実・意見などを述べる基本形。|She studies English.|中学 P2 Ch.1–2
    transform|be・一般動詞・助動詞の変形|beはnotや倒置、一般動詞はdo/does/did＋原形、助動詞はそのままnotや倒置に対応する。|She doesn't study. / Does she study?
    negative|否定|文全体・部分・程度・対象を否定する。||発展 Ch.17 p.599
      totalpart|全体否定・部分否定|全体を否定するか、すべてがそうとは限らないという意味にする。|None came. / Not everyone came.
      doubleneg|二重否定|否定の要素を二つ含む。文脈により肯定的・弱い肯定などになる。|not uncommon
      noexpression|no・not以外の否定|noは名詞を直接限定。never、hardly、seldom、fewなども否定的意味。|No students came. / I hardly know him.
      negscope|否定の範囲・位置|notがどの語句・意味を否定するか確認する。強調やthat節との位置も関連。|I don't think he'll come.
      negemphasis|否定の強調|at all、in the leastなどで否定を強める。|I don't mind at all.
    questions|疑問文|情報を尋ねる・確認する。||発展 Ch.18 p.613・中学 P2 Ch.4 / P3 Ch.4
      yesno|Yes/No疑問文・選択疑問文|be・助動詞等を主語の前に置き、一般動詞はdoを使う。選択肢にはorを用いる。|Do you study? / Tea or coffee?
      whquestion|疑問詞疑問文|疑問詞に知りたい情報を置き換える。疑問詞が主語の場合は通常倒置不要。|Who came? / Where do you live?
      negativequestion|否定疑問文|否定を含む質問。英語のyes/noは事実の肯否に対応する。|Don't you like it? — Yes, I do.
      tag|付加疑問文|文末で確認する。一般に肯定文に否定タグ、否定文に肯定タグ。特殊な定型もある。|You're ready, aren't you?
      rhetorical|修辞疑問文|返答を主目的にせず主張・感情を表す。|Who knows?
      suggestion|提案・依頼・疑問文の出だし|why、how、mindなどの会話表現。間接疑問で丁寧にできる。|Why don't we go? / Would you mind opening the window?
    imperative|命令文|通常は原形から始め、指示・依頼・提案を表す。主語youは通常省略。||発展 Ch.16 p.583・中学 P2 Ch.5 p.198
      impneg|肯定・否定命令|動詞原形／Don't＋原形。please・justなどで調整。|Please sit down. / Don't touch it.
      lets|Let's・命令文＋and/or|提案、命令に条件・結果をつなげる。|Let's go. / Hurry up, or you'll be late.
    exclamation|感嘆文|驚き・感動・程度などを強調する。|What a nice day! / How beautiful!
    there|There is 構文|存在する人・物を話題として新たに導入する。場所のthereとは別の働き。||発展 Ch.16 p.593・中学 P2 Ch.5 p.206
      thereforms|形・否定・疑問・時制|there is/are等。後続名詞と数を合わせるのが基本。|There are two books. / Are there any books?
      therepart|There is＋名詞＋分詞|存在する対象を分詞で修飾し説明する。|There is a cat sleeping on the sofa.
  advanced|発展構文|複数の文法概念を組み合わせ、比較・焦点化・語順や情報量の調整を行う。
    comparison|比較|形容詞・副詞の程度を他の対象・基準と比較する。||発展 Ch.21 p.721・中学 P4 Ch.4 p.408
      equalcomp|原級 as ～ as|同程度を示す形。後ろには名詞句・節などを置き、not as～asは「ほど～でない」。|as tall as him / not as fast as ...
        asidiom|原級の慣用表現・数量|as soon as possible・as many/much＋名詞など。|as many books as possible
        multiples|倍数表現|twice、three timesなど＋as ～ asで倍数を示す。|twice as large as ...
      comparative|比較級 -er / more|差を比較する。than以降に比較基準を置く。|taller / more useful
        compirreg|不規則変化|good/well→better→best、bad→worse→worstなど。
        compsyntax|比較級の構造・省略|thanの後は比較対象の句・節など。文脈によって共通部分を省略する。|She is taller than I am.
        compemphasis|比較級の強調|much、far、even、a littleなどで差の程度を示す。|much better
        latincomp|ラテン比較級|superior / inferior / seniorなど、thanではなくtoを取る語。|superior to ...
        thecomp|the＋比較級|比例や対応する変化を表す。|The more you practice, the better you become.
        selfcomparison|自者比較・慣用表現|一つの対象の二つの性質を比較。more and more等の頻出表現もある。|more kind than clever
        nocomp|no / not＋比較級＋than|程度差の否定や数量の上限など、noとnotの意味・構造を区別。|no more than / not more than / no less than
      superlative|最上級 -est / most|ある範囲内で最も程度が高いこと。|the tallest / the most useful
        superrange|範囲・単複の区別|inは場所・集団、ofは複数の対象など。one of the＋最上級＋複数名詞。|one of the best books
        superemphasis|最上級の強調|by farなどで際立った差を強調する。|by far the best
        virtualsuper|実質最上級|比較級や否定を組み合わせ、最上級相当の意味を作る。|Nothing is better than this.
        likecomp|like＋better/best・more/most|好みの程度や最も好きなものを比較する。|I like this one best.
    emphasis|強調構文・強調|情報の一部に焦点を当てる。||発展 Ch.23 p.845
      cleft|It is ～ that ...|強調したい要素をbeの後へ出し、残りをthat以下に置く。|It was yesterday that I met her.
        cleftvar|強調構文の識別・変形|仮主語itと区別し、強調要素を戻すと元の文が成立するかを見る。疑問形・not untilなどもある。|It was not until then that I knew.
      emphaticdo|doによる強調|肯定文の一般動詞前にdo/does/didを置く。|I do understand.
    inversion|倒置・語順変更|通常の主語・動詞等の並びを変える。||発展 Ch.23 p.860
      optionalinv|任意倒置|場所・情報の流れ・文体によって語順を変える。SV/SVCの倒置、OやCの前置を含む語順変更も関連。|On the hill stood a house.
      mandatoryinv|強制倒置|否定・準否定表現の文頭、only＋副詞句など所定の構造で助動詞等を主語の前に置く。|Never have I seen it.
      subjinv|仮定法・比較などの倒置|ifを省略する倒置、So do Iなどの同意表現。|Had I known, ... / So do I.
    ellipsis|省略|文脈や文法から補える要素を省く。that節・関係代名詞・主語＋be・代不定詞・比較対象・共通要素・if省略に横断的に関係。
    apposition|同格|同じ対象を指す語句や、名詞の内容を説明する節など。|my friend Alice / the idea that ... / here in Japan
`;
const refs = [
['noun','determiner','名詞の限定'],['noun','pronoun','代用'],['noun','adjective','修飾'],['noun','nounphrase','名詞相当'],['noun','nounclause','名詞相当'],['adjective','complement','補語'],['adjective','participle','形容詞的'],['adjective','adjclause','形容詞相当'],['adverb','modifier','修飾'],['adverb','advclause','副詞相当'],['adverb','participial','副詞的'],['adverb','comparison','程度比較'],['prep','pphrase','句を作る'],['prep','gerund','前置詞の後'],['prep','relprep','関係詞との組合せ'],['conjunction','clause','節を導く'],['subord','advclause','副詞節を導く'],['nouncon','nounclause','名詞節を導く'],['conjunctadv','coord','品詞の区別'],['that','relthat','構造の区別'],['that','thatclause','構造の区別'],['that','cleft','強調'],['that','appthat','同格'],['verbkind','patterns','文型を決める'],['valency','patterns','目的語と文型'],['beverb','progressive','be＋ing'],['beverb','passive','be＋p.p.'],['progressive','presentpart','現在分詞'],['perfect','pastpart','過去分詞'],['perfectprog','progressive','進行＋完了'],['perfectprog','perfect','完了＋進行'],['passive','pastpart','過去分詞'],['passive','svoc','文型の変形'],['passive','svoo','文型の変形'],['auxiliary','transform','疑問・否定'],['auxiliary','mood','法・意味'],['modalperfect','perfect','have p.p.'],['mood','past','心理的距離'],['subjpastperfect','pastperfect','過去完了形'],['subjwithout','inversion','if省略'],['shouldspecial','subjpresent','提案・要求'],['infinitive','gerund','名詞的用法・語法'],['infinitive','objinf','SVOC'],['bareinf','causative','使役'],['bareinf','perception','知覚'],['infnoun','nounphrase','名詞的'],['infadj','adjphrase','形容詞的'],['infadv','advphrase','副詞的'],['gerund','nounphrase','名詞的'],['participle','adjphrase','形容詞的'],['participle','participial','分詞構文'],['presentpart','gerund','同じ-ing形'],['participial','advclause','意味・機能の対応'],['relative','adjclause','名詞を説明'],['relpron','pronoun','節内の名詞的役割'],['reladv','adverb','節内の副詞的役割'],['what','nounclause','名詞節'],['compoundrel','advclause','譲歩'],['interrogative','embedded','間接疑問'],['interrogative','questions','質問'],['questioninf','infinitive','不定詞'],['timepresent','clausecontrast','時制の区別'],['dummyit','infnoun','真主語・真目的語'],['dummyit','thatroles','真主語'],['dummyit','cleft','構造の区別'],['comparison','adjective','程度比較'],['comparison','adverb','程度比較'],['compsyntax','ellipsis','省略'],['inversion','negative','否定語の前置'],['ellipsis','ellipssbe','節内省略'],['ellipsis','relobject','目的格省略'],['ellipsis','infellipsis','代不定詞'],['ellipsis','subjwithout','if省略'],['apposition','appthat','内容の説明'],['therepart','participle','分詞修飾'],
["infinitive", "noun", "名詞的用法"],
["infinitive", "adjective", "形容詞的用法"],
["infinitive", "adverb", "副詞的用法"],
["infinitive", "verbkind", "動詞の非定形"],
["infnoun", "noun", "名詞の働き"],
["infnoun", "subject", "主語になれる"],
["infnoun", "object", "目的語になれる"],
["infnoun", "complement", "補語になれる"],
["infadj", "noun", "名詞を修飾"],
["infadj", "adjective", "形容詞相当"],
["infadj", "modifier", "後置修飾"],
["infadj", "attr", "名詞の限定"],
["infadv", "adverb", "副詞相当"],
["infadv", "modifier", "目的・理由等の修飾"],
["bareinf", "modal", "原形を要求"],
["infperfect", "perfect", "have＋過去分詞"],
["infprogressive", "progressive", "進行不定詞"],
["infprogressive", "passive", "受動不定詞"],
["infsubject", "subject", "意味上の主語"],
["infnegative", "negative", "不定詞の否定"],
["inforientation", "to", "前置詞との区別"],
["inforientation", "tovsing", "目的語の語法"],
["beto", "future", "予定の表現"],
["beto", "modal", "義務など"],
["idiominf", "enough", "enough＋to do"],
["idiominf", "advtypes", "程度・結果"],
["help", "bareinf", "原形も可能"],
["help", "infinitive", "to不定詞も可能"],
["gerund", "noun", "名詞相当"],
["gerund", "verbkind", "動詞の非定形"],
["gerund", "subject", "主語になれる"],
["gerund", "object", "目的語になれる"],
["gerund", "complement", "補語になれる"],
["gerundroles", "prep", "前置詞の目的語"],
["gerundforms", "perfect", "完了動名詞"],
["gerundforms", "passive", "受動動名詞"],
["tovsing", "infinitive", "toと-ingを区別"],
["gerundidiom", "to", "前置詞to＋-ing"],
["participle", "noun", "名詞の修飾"],
["participle", "complement", "形容詞的補語"],
["participle", "verbkind", "動詞の非定形"],
["partposition", "attr", "限定修飾"],
["partposition", "pred", "補語にもなる"],
["presentpart", "adjective", "形容詞的用法"],
["pastpart", "adjective", "形容詞的用法"],
["perception", "presentpart", "進行中の知覚"],
["perception", "pastpart", "受動・結果の知覚"],
["keepget", "participle", "目的格補語"],
["emotionpart", "emotionaladj", "感情形容詞"],
["partcontrast", "voice", "能動・受動"],
["partvar", "perfect", "完了分詞構文"],
["partvar", "subject", "意味上の主語"],
["partvar", "negative", "否定形"],
["partorigin", "gerund", "-ingの用法を識別"],
["partorigin", "progressive", "-ingの用法を識別"],
["participial", "modifier", "主節の補足"],
["participial", "advphrase", "副詞相当"],
["noun", "subject", "主語になれる"],
["noun", "object", "目的語になれる"],
["noun", "complement", "補語になれる"],
["pronoun", "subject", "主語の役割"],
["pronoun", "object", "目的語の役割"],
["pronoun", "complement", "補語の役割"],
["personal", "order", "人称と一致"],
["personal", "subject", "主格"],
["personal", "object", "目的格"],
["possessdet", "possesspron", "限定詞と代名詞の区別"],
["demonstrdet", "demonstr", "限定詞と代名詞の区別"],
["quant", "mass", "数え方"],
["quant", "count", "数え方"],
["article", "count", "冠詞と可算性"],
["article", "mass", "冠詞と不可算性"],
["article", "generic", "総称と冠詞"],
["count", "order", "単複と動詞の一致"],
["collective", "order", "集合名詞と一致"],
["partof", "order", "部分表現と一致"],
["possessive", "possessdet", "所有の限定"],
["adjderived", "noun", "the＋形容詞"],
["attr", "modifier", "名詞を修飾"],
["pred", "svc", "主格補語"],
["pred", "svoc", "目的格補語"],
["adverb", "predicate", "動詞を修飾"],
["adverb", "adjective", "程度などの修飾"],
["adverbnoun", "prep", "前置詞の有無"],
["frequency", "auxiliary", "助動詞との位置"],
["prepphrase", "pphrase", "前置詞句"],
["pphrase", "adjphrase", "形容詞的修飾"],
["pphrase", "advphrase", "副詞的修飾"],
["pphrase", "modifier", "修飾語"],
["prep", "noun", "後ろに名詞相当表現"],
["prep", "pronoun", "目的格代名詞"],
["prep", "subord", "前置詞と接続詞の区別"],
["nounphrase", "subject", "主語相当"],
["nounphrase", "object", "目的語相当"],
["nounphrase", "complement", "補語相当"],
["nounclause", "subject", "主語になれる"],
["nounclause", "object", "目的語になれる"],
["nounclause", "complement", "補語になれる"],
["adjclause", "noun", "名詞を修飾"],
["advclause", "modifier", "主節を修飾"],
["thatroles", "svoo", "名詞節が目的語"],
["thatroles", "emotionaladj", "形容詞の補部"],
["whether", "questions", "Yes/Noの内容"],
["whether", "questioninf", "whether＋to"],
["embedded", "whquestion", "疑問文との語順の区別"],
["intpron", "pronoun", "疑問代名詞"],
["intdet", "determiner", "疑問限定詞"],
["intadv", "adverb", "疑問副詞"],
["intpron", "relpron", "同じ形式と異なる働き"],
["intadv", "reladv", "疑問詞と関係詞"],
["intdet", "reldet", "疑問と関係の区別"],
["how", "exclamation", "Howの感嘆文"],
["relsubject", "subject", "節内の主語"],
["relobject", "object", "節内の目的語"],
["relpos", "possessdet", "節内の所有限定"],
["relcomp", "complement", "節内の補語"],
["reladv", "adjclause", "名詞を修飾する節"],
["what", "intpron", "疑問詞whatと区別"],
["whatprep", "prep", "名詞節を受ける"],
["reldet", "determiner", "名詞を限定"],
["evercontrast", "conjunctadv", "howeverの区別"],
["predicate", "verbkind", "定形の本動詞・助動詞"],
["predicate", "auxiliary", "助動詞と本動詞"],
["predicate", "tense", "時制の担い手"],
["valency", "sv", "自動詞"],
["valency", "svo", "他動詞"],
["valency", "svc", "補語を取る用法"],
["svc", "subject", "Sの状態"],
["svc", "complement", "主格補語"],
["svc", "beverb", "代表的な連結動詞"],
["svo", "object", "目的語"],
["svoo", "object", "二つの目的語"],
["svoc", "object", "目的語"],
["svoc", "complement", "目的格補語"],
["givebuy", "to", "授与先"],
["givebuy", "for", "受益者"],
["regard", "prep", "asの構造"],
["svoc", "infinitive", "不定詞がC"],
["svoc", "participle", "分詞がC"],
["inflect", "tense", "現在形・過去形"],
["inflect", "presentpart", "-ing形"],
["inflect", "pastpart", "過去分詞形"],
["inflect", "imperative", "原形"],
["actionstate", "progspecial", "進行形との相性"],
["present", "order", "三単現の一致"],
["past", "subjp", "心理的距離"],
["future", "goingto", "未来の表現"],
["future", "progplan", "予定の表現"],
["future", "will", "未来の表現"],
["sequence", "nounclause", "従属節の時制"],
["timepresent", "timecond", "未来と時・条件節"],
["progressive", "auxprimary", "be助動詞"],
["perfect", "auxprimary", "have助動詞"],
["perfectprog", "pastpart", "have been＋ing"],
["perfectlimits", "past", "過去形との区別"],
["presentperfect", "pastperfect", "基準時が異なる"],
["pastperfect", "futureperfect", "基準時が異なる"],
["perfectprog", "presentpart", "進行の-ing"],
["modal", "modalperfect", "過去への推量等"],
["will", "usedto", "wouldの過去習慣"],
["can", "able", "代用表現"],
["must", "haveto", "義務・必要性"],
["shall", "shouldspecial", "特殊なshould"],
["may", "mayidiom", "慣用表現"],
["auxprimary", "emphaticdo", "doの強調"],
["auxprimary", "transform", "否定・疑問"],
["passive", "object", "主語への移動"],
["passive", "auxprimary", "be助動詞"],
["passforms", "progressive", "進行受動"],
["passforms", "perfect", "完了受動"],
["passforms", "modal", "助動詞＋受動"],
["passquestion", "questions", "疑問の構造"],
["passsay", "dummyit", "仮主語"],
["passemotion", "emotionpart", "感情動詞"],
["mood", "imperative", "命令法"],
["subjp", "will", "would＋原形"],
["subjpastperfect", "modalperfect", "would have p.p."],
["mixed", "subjp", "現在の仮定"],
["mixed", "subjpastperfect", "過去の仮定"],
["subjfuture", "timecond", "条件の節"],
["wish", "subjp", "現在の願望"],
["wish", "subjpastperfect", "過去の願望"],
["subjinv", "subjwithout", "ifの省略"],
["subjinv", "mood", "仮定法"],
["transform", "beverb", "be動詞中心"],
["transform", "negative", "否定"],
["transform", "questions", "疑問"],
["negativequestion", "negative", "否定を含む"],
["tag", "auxiliary", "助動詞の対応"],
["whquestion", "interrogative", "疑問詞"],
["suggestion", "modal", "丁寧さ・提案"],
["lets", "coord", "and / or"],
["exclamation", "interrogative", "What / How"],
["there", "beverb", "存在のbe"],
["thereforms", "order", "数の一致"],
["thereforms", "tense", "時制の変化"],
["therepart", "partposition", "名詞の後置修飾"],
["equalcomp", "adjective", "原級"],
["equalcomp", "adverb", "原級"],
["comparative", "adjective", "比較級"],
["comparative", "adverb", "比較級"],
["superlative", "adjective", "最上級"],
["superlative", "adverb", "最上級"],
["superlative", "definite", "定冠詞"],
["superrange", "prep", "in / of"],
["superrange", "plural", "複数形"],
["compemphasis", "adverb", "程度の強調"],
["superemphasis", "adverb", "程度の強調"],
["latincomp", "to", "前置詞to"],
["nocomp", "negative", "no / not"],
["virtualsuper", "negative", "否定を使う"],
["asidiom", "quant", "数量を比較"],
["multiples", "numeral", "倍数"],
["cleftvar", "dummyit", "仮主語との区別"],
["mandatoryinv", "negative", "否定を前置"],
["mandatoryinv", "auxiliary", "助動詞倒置"],
["mandatoryinv", "advposition", "副詞の前置"],
["optionalinv", "order", "語順変更"],
["optionalinv", "patterns", "文型との関係"],
["ellipsis", "thatclause", "that省略"],
["ellipsis", "coordreading", "並列の共通要素"],
["apposition", "noun", "名詞の同格"],
["apposition", "advspecialuse", "副詞の同格的用法"]
];
function parseGrammar(){
 const byId=new Map(),stack=[];
 for(const line of GRAMMAR.trimEnd().split('\n')){
  if(!line.trim())continue;
  const depth=line.match(/^ */)[0].length/2;
  let [id,title,description,example='',reference='']=line.trim().split('|');
  if(example.startsWith('発展 Ch.')||example.startsWith('中学 P')){reference=example;example='';}
  const parent=depth?stack[depth-1]:null;
  if(byId.has(id)||!title||!description||(depth&&!parent))throw Error('Invalid grammar node: '+line);
  const node={id,title,description,example,reference,depth,parent,children:[],links:[]};
  if(parent)parent.children.push(node);
  byId.set(id,node);stack[depth]=node;stack.length=depth+1;
 }
 for(const [a,b,label] of refs){const x=byId.get(a),y=byId.get(b);if(!x||!y)throw Error('Invalid link: '+a+' / '+b);if(!x.links.some(l=>l.node===y)){x.links.push({node:y,label});y.links.push({node:x,label});}}
 return {root:byId.get('root'),byId};
}
