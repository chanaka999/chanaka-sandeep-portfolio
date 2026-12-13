import React, { useEffect, useRef } from 'react';

// On scroll, the hero photo dissolves into dust, the dust gathers into a
// paper rocket, and the rocket then travels down the page like a guide
// while the sections load. Scrolling back up reverses everything.
// Dust colours are pre-sampled from chanaka-photo.png (72x96 grid) and
// embedded below, so no canvas pixel reading is needed (works from file://).
// Regenerate PHOTO_COLORS_B64 if the hero photo changes.
const COLS = 72;
const ROWS = 96;
const PHOTO_COLORS_B64 = 'hYN8goB5gn96h4V/h4Z/hoZ/iIiBiIiBiImBjYx/jo2Ajo2Fjo2FjYt/jYuAkZCGj46DlZSFlpWHlZSIlZWJnZ2Pnp+RmJmLlZmLkpWJlZSIlZWIkpOHkZGHj46Fj46FjIqDmpaMmZaLkY2GjIqCjIqBjoyDjouCjouBjYqBjYuBjYuBi4qAiYd/iId+iYh+ioqAiIh/iYmAiouCiouCi4yDiouCioyDjY+Gj5KIkJSKlJeMlZeLmJyOl5qNlJiMk5aNkZOLkZOJk5WJlZeMk5WLlJWLlpeMhoV9goB7gX95hoR+h4Z/h4eAiYiBi4qDiouDi4uBjYyCkI+GkI6Ej42CkI6EkI+EkZCEk5KEk5KFlpaJmZmKnJyNnJ6PnJ+RlJaKj5CElZaJmpqNmJiOjo6Fj4+GmJeNlJKIopyQpZ6SlZGJkY2Gk5CHlZKHkpCFko+Dk5CDko+Cj42CjYyBjIuBioqAi4qAi4p/iYmAi4uCjI2EjI2EjI2Di4yDjY6Fj5GIkZOKlJeNk5aNlpiOl5mNlZiNl5qPmJmPlZeNl5mOnp+SmpyRl5mPk5WKkpKJh4Z/hIN9goF7hYV+h4eAh4aAiIeBi4uEjIuEioqCjY2EkY+HkpCGkpCGkI6EjYyCkpGGkI+Ek5KGmJiKnZ6Om5uMnJ2Onp+RkZGGkZKGm5uPn5+Tl5iNk5SJmZiNnZyQl5aLnpqOoJuPmpaOk5CJm5eOl5OJlZKHlZOHm5eJlpKFkY6DkY+Ej42DjIuCi4qBjIuBjYyCjYyCjIyDjIyEi4yDi4yCjo6FkZKJlJWMlJWMkpSLlpeNk5WLmJqQmpySmJqQmJqPmJqOn6GUm5ySl5iOlZeLk5SKh4aAhoZ/hYV+hoV+hoV/hoaAiIeBjIuEjIyEjo6Gj46Gj42FkI+GkZCFkI+DkY+FkpGHkI+FkZCFlJSIlpeKmJiMlpaKl5eMmJmOmpuPmZmOmZmOm5yPnZyQlpWJlJSJlZSKkpCHlZSLmpeOko+HlJGIlZKJlZKIlJKHlpOHlZKGkY6EkY+EjoyCjouCjoyDjYyCjYuBjoyCjIuCjIyEjY2FjIyDjo6GkJCIk5OLj5CIkJGJlpeNk5SKlJaNlpiOlJeOlZeNlpiNmJiOk5OLk5SLk5WKj5CGhoZ/iIeAh4d/h4aAiIiCiIeBi4qEjo6Hjo6GkJCIkZCIjYyFkI6FkJCFkZCGjo2DkpGHkZCFkpGFlpaJmJiLmZmNkpOHlZaLnZ6SnJ2QnZyQnZ2Rn5+SnJuNmpqOlJSLmJeOmJeNl5aMlJOKlZOKk5GIlZKJl5SKlJGGlZKHlpOHk5GFj42Cj4yDj4yDjoyCjouAj42Bjo2Cjo2Ejo2Fjo6Gj4+GkJCIkJCJkpKLk5OLkpOKlZaNlZaNmZqQnJ6TlpiPl5mQl5mPmJiOlZWNlJWMlJWLkJCGhoV+iIeAiYiBiYiCh4aAiIeBjIuEjY2GjY2Gj46HkI+IkZCIj46Gj46FjYuCh4V9j46Ej46EkJCFlpaKmJiLl5eLlpWLmJmNm5uQnJuQm5qPmJiNmpqPmZmOm5uRlJSMlpeNlpaNlpaNlpWMlZSLlJKJk5GIk5GIkY6GkI6Fko+FkY6EjoyCj4yDj4yDj42DkI6DkI6DjoyCjYyDjoyEjo6GkJCHkJCIkZGKkpKLkpOLlJWMj4+HmJqQl5mPkZOJl5iQmpuTmpuSmZmQlZWNlZWNlZWMj46GhoZ+h4eAiYmCiYiCh4eBi4uFjIyFjIyGjY2Gj46HkI+Ij4+Hjo2FjYyCiol/iomAj46Ej46EkI+Gk5KIkpGHk5KHk5OImJmMm5uQm5uPlZWLlJWMmpqQlZWNkpGLl5eQm5uTm5uTm5ySmpqQlpaLlpaMmJeOko+Hj42FjYuCjoyCjouCjouBjYuBjoyCkI2DkI6Dj42Cj42DjoyEjo2Fj46Gj46GkZCIk5KKkZKKkpOLkJGJj4+HlpaNlZaNkpSLmJmQmZqSmZmQmJiPk5SLkZGJlZWMkZCIh4d/iIiBioqDjIyFjI2GjY6HjY2HjY2Gj46Ij4+IkZGJkZGJkZGJj46Gi4qBjo6FkZGHkJCGkI+Gk5OIlZWIlJWImZmKoKCOmJiLn6CRn5+TnJuSoKCWnZyUnJyUo6Ocpaaepqedt7mstbWnsrCiqamcnJqNkI+DjoyBjYuAjYqAjYqBjYqBjYuCjYuBjouBjouBkI6Ck5GGkI+FkI6FkZCHkI+HkpGJk5OKk5OLlJWNkpKKkpKKl5iPm5yTm5yTm5yTmpuSl5iOmZqQlJWMk5OKlJSLjo6GiIiBiIiAiYmCjY2GjY2GjIyGjo2HkZCKj4+Jj4+Ijo6HkJCJlZSNjYyFjIyEj4+Gi4uCjo6FjYyDjo6EkpKGmJmLnZyMmpqLpqaVo6OVn5+Tnp6UnZ2VoKCYqamitLSqxsS7wL60ipCIRVJQcnp0nqCTvLiktrGfoJyQjIl9iod9jImBj42EjYuCjIqBjouCjYmAkI2EkpGHkY+Gj46FkI+Gj46Gj46GkpGJkpKKkpKLkZCJk5OLlZaNkpOKkZCJlZaOkpOLkpOLlJSMkZGIkJCJk5OLkZGIi4uDi4uDjIyFjY6GjY2GjY2GkI+JkpKMkpKLk5ONkpKMj46IkpGKj4+IkZGIkJCHkI+HkI+Gj46FkI+Fi4uAl5aJm5mLoaCPpaWUpaWXo6OXoaGXpKOaqaies7KpwcC4h42HNEZKARQeAA0YAAoVBBggKj1AVGJeh4uAoaCSi4h+joyEkY6FjIqBi4mBjYqBjIh/j4yDkY+GkI6FkY+HkY+HkY+GkZCHkZCIkpGJlJOMkZCJlJWMkpOLkpKKl5eOlpePkpOMkZKKkpOLkZGJkpKKkZGJjIuEiouDi4yEi4yFjo6HkZKKkI+JkpGLk5OMkpKMkpKMkI+JjoyHjo2IkI+JkI+IkpGJkZCJkI+HkpGGkI+DkI+DlJKHmJaJpKKRnp6Qo6KVpqSZpKKaoqKZt7equLqwWGVlAxghABEcBx8oBxcfCBYfAxIbAAwWABEbBRsganFpsK2hlJKIjIl/iYZ+jIiAjIiAioZ9joqBkI6EjouDjYmCjoyEkI+GkI6HkI6IkY+Ik5OLlJOMlpaOkZGKkJCJlZSNkpKMkZGKkZKLkJCJkZGJkpGKkJCIiomDiIqCiYuDi4yFjY6HkZGLkpGMkpGMj5CJiYmEkpKMkZCLjYyIj46Jj46IkZCJj46HjYuEk5KJkZCGkI+Fl5WIlpOGmZeKoZ+RnJqOmZiNnJuSmZiRmJmRuLmwWGVmAhwnDCUuCiQtByYuCCMtBRgjBBQdBRAYBhMdAhIbAAoSaG5oop+RhYF3iIR8ioZ/ioZ+iYV9jImAj4yCjoqBioZ+jImBjoyEjoyFjoyGkI+IkZCJj4+IkpKKkJCJjo6Ijo6IiIiDjo6HkZGKkJCJjo6Hjo2Gk5OKkI+HiIqCiImCiImDjo6IkZGLkpKMlJSOlJSOk5OOlJSOlJSPkZGMlZSPkpKMk5KLkpGLkpGJkpCIkpGJlZSLlZOJkpCElZSHnZuOnJuOnJuOnZySm5mRtLSpjpWQCiErDSkyCycvCSIsBxkkBhghBBYgBBAaAw8WAQkTBAwVAAkTHCoupaSVjYh8i4d/iod/i4d+i4d/jYmAj4uCj4uCjouCjYqDjYuDjYyEjYyFjo2GkI+IkJCJk5OLkpKLjo6HjY6Hj4+Ijo6Ijo6Hj46Hjo6Fj4+Gjo2GiomDiIqDiYqDiouEjIyHkJCKkZKLkJGLkZGLkZGMkJCLkZGMk5SNk5KMk5ONlJONk5KLkZGJk5OKlJKKkZCHkpGGkpGFlZOHlpSImZeLnZyQn56TnJuSsLCkZG1pAxskDSUsCBolBhMeBhcgBAwZBRQfBREaAwcRAwgSAgsTAAgSGCQqnJyPlpGEjoqBi4h/ioZ9ioZ9jYh/jYmAjIh/jImAjImCjoyEj42FjYyFjY2Gjo6Hjo6HkpKLj5CIjI6GkJCJj5CJjY2Gi4yFi4uEj4+HjY2Fi4uEi4qDhoiBhoeBh4iCi4yGjY2Ijo+JkpONkpKMkZKMkJCLj4+Lk5OOlJSPl5eSlpaQmJiRkpKLkpKKlJOKkpCHkI6CkpCEk5KHlZGGlpOImpmOnJuRnJuQq6qdW2RiAQ8aCBUfCiUwBiEsARgiCSArBxwmABolABIeAAwYAg0WCxMbAAMMbnJqnJWFi4d9jYqAi4h+ioZ8j4qAjoqBioZ+jYqAjYqCjYuDjYuEjIyFjI2Fjo6GkI+IkZGKj5CIjI2Fjo+HjIyGjI2GiouEjI2GjI2FjY2GjYyFiYiCiIqDh4mCiYqEiYqFi4yGkZKNl5iSl5eRmJiSlJWQkpKOlpWRlpWRlJSPmJiSl5iQmJiRk5GKlJKJkpGHkY+Ek5GFlJKGlJGFl5WJmpiMm5mOnpyQrqueUl9dFCYvOD9AFyQoHiUpJSktDBsoBRwnKiorMSwsJSYlUTouUjwwAA8Ya29poJeHkIt+j4yBjYp/jol+k46Dk4+EkY2CkY2Dj4uDjouDjoyEjIuEjY2Fjo2Gj4+Ijo6HjY2Gi4uFjY2HjY2HjIyFjIyGjY2GjY2Gjo2HjY2GjIyFiouFjI2HjY+JjI2Hj5GLkpOOk5KNlZSOlZWQk5OOlZaRmJmUmJiTlZSPlJSNl5aPl5aPl5aOlpSLk5KHkpCFlJGGlZGGlZKGl5SImpaKmpaKl5SLpKKWW2dmPUJFxJ+Qv5J+ypZ/z52EqYBrnHNeyI9vzY9svHtSs21EcU4zDiAkd3hyoJeGkY2AkY2Ck46DlZGGlZGFlZCFk4+Ej4uCjouDjouEjIqDi4qDjIuEi4mDiYeBjY2GjY2HjIyGjo6IjY2HjI2HjI2GjY2HkJCJjYyGjYyFi4qDiYmEiYqFjI6Ijo6Jjo+JkpKNlJSPlJWPlZWPlZWQlJSPmZiTmJeRmZiTmpuVnZ2XlpSPk5GKlpWLlpSKko+Fk4+FlZGGlZGGlpOHm5WDnZeGmpaMoZ2Pc3RuU01N0KeU3KeQ4auT5LCU67CQ7rCN3Zx60ZNuwX9WtnBJjV9BNjYvfXtyn5WCkYx/j4qAk4+FmJSHmZWIl5SIlpGHlI+Fj4yDjImCi4mCjYyFjYuFiYmDiIiCioqDjY2HjY2Ijo2Ijo6Ii4yGjIyHj46IkZCJjo6HioqEiIeBiouGiYuGiouGjY6IjY2Ij4+Ljo+JkpONlJSPl5eRlZSPlpaRl5eSnJyWoqKcnZyWlJONlJKLmJePl5SLk5CGk4+ElZCFlJGGlpKHnZaBnpeGm5aLmpWGhYJ3h3Nn1aeU4auT57GU77Wa4aWK4KiM4qOD2pZuzYpksHFOqXNSfGNOh4V6lI58kop7lI+ElpKGmJSHnZmNnJiMl5KHlI+EkIyCj4yDjYqDjoyFjYyFi4qEiYmDioqDi4uFjIyHjo6IjIyHioqGi4uGj46IkJCJjI2Hh4iCi4qDiouGiouGiouGiYqFi4yHi4uHjI2IjI2Hk5OOk5OPlJSQk5OOkJCMnp6YnZyWl5aRl5aPlZSMlZOKlJKJlJGHk5CGlZGGlZKHmJOHnJeMnJaNmpSKmZOHnZB/uJ2MxJ2PjXZtjXlwpYBw3KGI5aqPwo53d15RaVZOhWBIoXBWgWVNlXRglXhljIZ5mZOFmJSHnZuOoJ2SnZmNm5aKl5SGk5CFkY+Fj42FjIqDiomCiIeBh4eBi4uEiYmDi4qEiouFiIiDiIiEiYiEioqFjIyGiYmDi4uGiIeCiYqFi4yGiYqGiouGjI2Ij5GLkZOOkZKMlZWQkJGMlpeSnJyXnp+ZnJyWn56Ynp2XmZiQlZSMlpSLl5WMlpOJlZOIlZGHlpGImZSLnpeNopqPn5qRt5CA0olxwqCNsIp2XkZBHSInJx0gmGBMyodkZj0xKiguRjc0gllDo3hbg15FxHdXzYRpj4V1lY5/m5iJnZuOoJyQoJyQnpuOmZeKlJOIkpCHj42FjIuEjIyFioqEiYmDjIyFi4uEiIiCiImDioqFioqFi4uGiIiDjIuFjo6HjYyGioiCiYqFi4yHiouGiYqFjY+JkZKMkZKNkZGNk5OOkJGMk5SPmZmUmpqWmpqVm5uVlZSNl5aPlpSNlpOMlpOLlZOJlZOIlZGHlZCHlZGJmJSLnpaNlpKLy5WB6ZqDxpaByJ2HpHJknW1ipHRnwYZw1I9vlVhBvodysXpjn2dRq3hZk2ZMvXBWzIBmhn1ujYd6lpOHnpuOnpuNoJyQm5iNlZKGk4+GkY+Hjo2Fjo6Gjo6HjIyHioqEjIyGi4yGiouFiouFiIiEh4eDiImEiYmEjY2HiYiDioiCh4aBiIqEiYuFi4yHi4yGi42Hjo+Kjo+KjY2Jk5SOlJWQlZWQl5iTlJSQlJSOkZGLkZGLlZSOl5WNlpSMlZOKlZOJlpOJl5OKlZCHkY6Fk4+HmZKKlI+JvpmJ3It0yJJ/3rSg462W4qWN5amR5a+c4JuCrGRG05V24aKC2Zl1uoFgmW1Vv25Vo21Wbmtji4R5k4+FnJqNnJiMmpaKmpeLnJeJl5OIkI2FkI+HkI+HjY2Hi4qFi4qEi4uFjY2Hi4uHiomEiIiDh4eCh4eCjIyGj46Ijo2Ijo2IjYuGiImEiouGjI2IjY6IiIqEjY6JkZKMlJSPlZWQlJWQl5eTmZmUmpmUmJiSlJSOkZCLmZeSmZeQlZOLlZOLlpOKl5SLl5OKlJCHkY2Ek5CHmZSMl5CLppaL3J6Hx5SA2KqV6bah6rSi252K5aqa8bGdxHxiy4du5KqQ15l3wYlmhGBNw35ef2lYdG5okouBlI+EmpWJnZiLlpGFm5eKpqGTmZWKkI2FkY+IkI6Ij42HjoyHi4qFjo6Hjo6IjIuGjIuGi4qFh4eCiYqEjYyGj46Ik5ONlJSNlJONiouFh4eDh4iDi4yHi4yHjo6KjY2Jj5CKlJaQk5OOl5aSmJeSlpaQmpqUmJeRlZONmJWQko+KkI2HkpCJko6Ik5CIkY2GjImCj4uEkY2HlJCJl5GMk42Ixp+Nuo99y52F46qU3p6H1paBsXdruYV3lGBUw35j4qaJ1Jp4sX5gb1JHn3RfaGFchHx2jYaAjIeBl5SKmZWJl5OIlpKJmZWMko+HkI6Hj42GjoyGjouGjYuGjYuHjYyHjIuGjYuGiomEioqFi4uGi4uHiomFjYyGj4+Ij46IiYeCioyGiImEh4iDiYqFjIyHjY2JjI2IjY2Ik5SNlJSPl5aRl5aQl5eRm5qVmJeRmJaQlZONlJKLk5GKk5CJko6Iko+Hko6Gj4yEkIyFkIyGk4+JlpKLlJCKkYqGamRkuZJ+36WGwYhwn3FnmGNdlWBbWTg+ZEZCuYRp1ppzi2RRLTAzWlVUc2xpe3Nxh4B7jYeAjouDlpKHmpaLmZWMk5CHkY6HkY+IjouFjouGjIqFi4mFi4mFjIqFi4mFi4qGi4qGiYmFjo6Ij4+JjIyHjo2HjY2HjIyGiomDiIqEioqFiImEiYmEjo6JkJCLjo6Jjo6Jk5SOk5KNkpGMmpmTlpaRmJeRmZeQm5mTlpSOlZONlZKLk5GKk5CJkpCIlJGJlJGJlJGKk5CKlJGLlZKLlpOLkZCNQU5XWFBSy5p+vIdrglNNxpmS0qCTsXp0bEVCqHdcn3FaJysxHSkuYltZe3Vyf3l2iIF8jomBj4yEk4+FlZGHlpKJk5CIkY+HkY6Hj4yGjoyGjYqFi4mEi4qFiYiEiYiEiomEi4qFioqGjo2IkZCLjIyHjIyFjIyFjo2HjIuFh4iCiYmEi4uGjIyHjo6JjI2IjIyGjo+JkJGMkJCLkpGLlJSOlJOOlZSOlpSOlZONlJKLlJGLlJKLl5SNlpSMk5GJlZOLlpSLlZKLlJKLlJKMkY+Jko+Jko+KWWFmABgpaFRPyotsypJ7yYeGwnuAsGllwIRrwX9jSzw7ABQjOEFEZmJefHh1g356h4N8ioZ/jIiCioeAjYqClZKKj42FjouFjYqFjYqEi4mEiYiDiYiDi4mFi4qGiomFiYiEioqFjo2IjYyHjY2IioqEjIyGj46Hjo2Hh4aAiouEjI2Hj4+JjY2HjY6IjY6Ijo2IkJCKkZCLkpGMk5KMlpWPlZSOlZONlZKLlZOMlZSNlpONlpOMlJKLlJOKk5GJlJKKko+IjoyFkI6HjoyFi4mDioiCiYeAbm5uGzRCEyY0m3Nk5KmKwoh3oW9nyI131Zd3iWFTFR0pBRUjTFFRbGhkfnt3hYB7hYB6hYF7g396gn54hYJ7ioiAiYZ/jImDjYqEi4iDioiDi4mEi4mEi4iEjYuHjoyIi4qGiomGj46IiYmEioqFjIyGjYyGi4qFjY2GjIuFjY2Gjo6Ijo+Jjo6HjY2GkJCKkJCLkJCKkJCKkZCKkZCKk5KMk5GLlJGLlJGLlJOLk5GLk5GLkpCJj42GjoyFjoyFjYuEjImDi4mCjIqEjYuEjIqDjIqDiId/g4SCgIOLABYuIC4/mnlxw5mMuY6DroF6cVVRGSYzAA4iKjZAenx6a2dieXZygn14iYN9h4J9gn56gHx3gH13g4B6hoJ8h4R+iYaAioiCiYaCioiDioiEi4iEioiEjIqGjYuGjYuHjYyHjIuGjIyGi4qEi4qEi4qEjYyGiYeBj4+Ijo6Hi4uFi4uFjo6Hj46Jjo2Ijo2Ij46Jj46IkI2Iko+Kk5CKkY+JkI2Hj42HjYuFjYqEi4mCioiCioiBioiCiYaBh4V/iIZ/iomBjIqDjYqEkpCIgn93kpeauaGpbltdABozByc9IjJGFCc7EiI5ABoyABAnHCYzX0dIh5CeeXZzbWhkf3t2g395g315gHx3gHx3gX55gn56hIB8hIB8hoN+h4R/iIWBiIWBioeEi4iEi4mEjYuHjoyIkI6Jjo2Ij46Ji4qFjoyHkY+Jj46HjIuFiIaAjY2Hi4uFjIyGjYyHjo2IjoyHjYyHkI+IkI+Jj46IkY+JkY6JkY6IkI6HjYqFiYaBh4SAhYJ9hYJ9hoR/h4V/h4R/hoR+hYN9hIN+goF6hYN7iIV/hoN7fHt4vsfYlH+OzJB+hWttDihAABgzABs1ABcxBhsyPzVAll1WXDY6lKO5oamyY15Zcm5pe3ZyfHh0fXl0fHl1f3t3gHx4gXx4gX56gX15g398h4N/h4N/iYaCioeDi4iEj4yIkI2JkI6KkI6JjIuGjYuGk5GLkI6IjYyFjIuFjYyFiYmDjY2Ijo6IjIyHj4+Jjo2HjYyGj46Ijo2IjoyHjYuGjYuGjoyGjYqFi4iDh4WAhIJ8gX56gn96hIJ9hIJ9hIJ8gYB6gYB7fHt4cnBsZ2VgdnV1n6Wsws3i2un/j4efp3No3KGNqXt0Y1NYNDlIV0ZOjVxZtHJmpWJUalBcrb/aq7vSmqa3iYyRamZfYFtUdHBsdXJucm5re3hzfnp1gH14gX55g397g398g398hIB9hYJ+ioeDjImFjImFjImFi4iEi4mEjIqFi4mEiIaAh4Z/iYiCh4aAkJCLkZGLkI+Kj46Jj46JjYyHjo2Hj46HjoyGjYuFi4mEi4mDi4mDiYeBiIWAh4R/hIN8gYB7goB7hIJ9goB7g4F8gYB6eHVvdXFsgYCBmqGtt8biydr50eD6zt73rLbWjmFizpN+0ZN/1paCy459yop2vn9tunxsnVtRmpKptszsprbNrL3atcfom6vCdHl+bmxmbGhhb2xneHVxfXp1gHx3gXx4gn15hIB8g397gn56hYJ9iIWBiYaCi4iDjYqFjYuFjIqFi4iDiIaAioiCi4mDjYyFj42GkpKMkZGLkJCKj46Jjo2Ijo2HjYyGjoyGjYuFjIqDioiCiYiCiIeBhoR+hIJ9hIJ9gH95fn14fHt3eHZzdXVwbGpkbmxoiYyQq7XHw9Pvyt39wdX2xNTy1+f8zdzyx9r4lHeGsm5fzZOAyo58zJF7xot3wod3vntopW5su8vstMTiprfSqrrVqLratsvxtsztpLTMgYqSZWNgZ2NccW5pdnNvenZzgHt4gn96gn97gX56g4B7hYF9hoN+ioeBi4mDi4mEjYqFjouFi4mCjImDjYuFkI6HkY6IkZGMkJGKkZGLjYyHjYyHjo2Hjo2HjIqFi4mDi4mDioiCiIaAhYR+g4F8g4F8gYF7fHx2fHt3dnVxY2JfX15agISJr7vPxdf2xNf5w9T0w9Tyw9Tyz9/7ucXhqrXQxdbwtrjUq3R1zY13z5R+yY11zZJ80JR8xYFsuKi6us/vmqbCmKfGqrzZprnYrMDiuc3ttsrvrMLonK3HeoKKWllUV1JObmlne3d0fXp2gH15gH15gHx5gHx4hIF8iIV/ioeCioeCi4mDjYuFj42Gk5GKkpCKlpOMj4yGkJGLlJSOlZSOkZCKkJCKkI6Jj42HjouFjIuEjYuEi4qDiYeBhIJ8gYB6goB6gH96f355f314eHZyaGZgpK6+zd//ydv7xNXzwdLwwtPxxdb0x9f1tsbllaPJnKzSssLlsb/hvcXkyJyW15V32J2F256B1pyHyL7NsL7dqbjZrL3iqrrer8DhrL/ersLktsnrvs7wuMztssntqcDjk6O5hIuTa2lnZ2Jfe3dzfXl2fXp2fnp2fnt3gH15hYJ9ioeCi4iDi4iDkI6Hko+Jj42HkpCJlpONkI6HkJGLlJONkpGLkpGMkZGLkI+Jj42Hj42HjYuEi4mCioiCiIaAhYN9goF7f354e3p2enh0enh0aGVgo6q01eb/xdXyw9Txxtj1vtDvvM3uxNT0v8/wtcbovc/yu83xu83xtsXouMjrw83qy5mO2ZR01p+NxMDUssHhsb7fuMfst8jsvs/xwdLzv9Hyus3tvM/vvs7wvM3vucrrssTmp7vercDenqixVFBNcWxpeHRxeXVyfHh0fnt3f3x4g4B8iYaBioeCi4mDkY6Iko+Jj4yHjYqEjImDh4R/k5SNk5ONkZCKkpGMkpGNkZCLj42Hj4yGjoyFioiCh4V/hoV+hIN8gYB6fHt2eHdyenh1amdii46S2en/zdv2yNfyx9fyxtfyxNXzvc7vvM3vxdb1ydn4zdz4w9L0xdT2x9f4wdHxuczvwMjmzKShw77RtMbousjovM3vvM3vw9P0w9LzwtLzwNLyvc/vvc/vw9P0v9DxvM3vusrss8TmrL3ascTXi5CTaWNgd3NweHNwe3h0fHl2fHl2gX56h4N+iIaAi4iCjYmEjouFkIyGjImDiYaAhIF7lpaRl5eSkpGMkZCLlJOOkZCLjYuFjYuFj42Fi4mCh4V/hYR9g4J7gYB5f314fXt2cG5pfHx70eDz1OP5z932yNfzyNjzv9Dtxtb1xdX0u8ztw9Tzw9PzyNf2ydj2v87xv8/yw9T1w9LzwtP1uszpv9Dsvs7vvs/ywNHyxtb2w9P0wdHywdHywNDywNDxv9Dxxtb2wdPzwtLxxNTyucrnucvms8beqLbBeHVyd3JueHRwfHl1e3h0eXZzf3x4hYJ8h4R/ioeBjIiCjIiCj42GkY6IjImDjImCj5CKkpKMkpGLkpGMkI+Kj42HjoyGjoyFj42GjIqDiIeAhoV+hIN9gYF7gH95fn14YmBctb/M2ur/zt300eD3yNj0w9Pvvc7txNX0xtb2vtDwwdPzwdPzwdLxx9b0yNf2wtLzvs7wvs3wu8vuu8vlwdLtvM3uw9T0xtb2xNTzwdHywNDxwNDxv9Dwvs/wv8/wyNj2wtLyxtbxx9fzvM3pwtLsucrkt8ndhIiKYFxYcm9se3h0e3d0e3h1fXp2gX55hYJ8iIR/ioaAjYmCkI2GkI2HjYqEi4iCjI2IjI2IkJCLkZCLkY+JkI6Jj46JkY+IkI6Hi4qDh4d/hYV+hYR9hIJ8hIN9d3VujpKU2+n+0d/2ytr1zdz0ytr0wNHtwNHxxNT0xNX1wNPywdPzwNLywNLywtHxw9Pyx9f0zdv3xNPzucnsydjzxdbyxNX1xtj1w9PywdTywdPyv8/xwdHyv9Dwtsnqssbox9f1xtbzxtXvy9ryv9DsxdbvvM3nuszkqbfEaWhkcW9qeHVxeXZyeHVxe3h0f3x3gn96hoN+iYaAjImCjouEjouEkI2Hj4uEkZKNkpKNkpKNjoyHjYuGkI6JkI6IkY+Ij42HioiBhoZ/hoZ/hoV+g4J8gH55cnFrwMvZ1ub9zt71x9f0yNfxx9jyu8zqwtPzxdX1wtTzwNPywdPzwNLyv9HwwdHwwNDwvc3uxtXzyNj0vs/ux9jyv9DtuMvswtXzwdPyv9LxwNTyvs/wwM/xxtb2vs/vuMvrusvsx9f0wdLsy9vxwdHsxtbuvs/pucvlu87jl52gcW5oeXVxdnNvcm9sd3Vxfnt2gX14hIF7iIZ/i4iBjImCjImDj4yGjomElJSOkpKMkZCKjoyHjYuFkI6IkI6IkI6HjIuEiIeAh4Z+iIZ/h4d/goJ9ZmRgiYyO2un9zNv1zNv3xdXzwdHvw9Pwvs7txdb2xdX2xdT1wtT0wNPywNLyv9HxwNHwwNDwv87vvs7uxdXzx9byzt32wtPxuszsuszsv9PyvdDvwNLxv9Dwvs/vxtj1wtLww9Pwx9f1wdHwvc7qxtbwvs7qxNPswNDqvM7nvs7ltMHMfHp2dHBsd3Vwd3RweHVxe3h0f3t3g4B6h4R+ioaAioaAi4eBjImDh4N+lZWQkZCKkI+IkpGKlZONko+KkY+Jko+JjYuEiYeAh4Z/iYeAiYiBh4aAbm1pusPP2Of+y9n0ydn1xNXytcXousrryNf0ydj1xtX2x9b2xNT1wtT0wdP0wNLywdHxwM/wv8/vvMztwtHxy9r1z931w9Pxvc/wvs/wv9HxvtDwwtLywNHxv9Dwv9DuxdXzucnpzt33ucrpvc7rvczouMjlwtHswNHsvs7ov87mvs3hio2Pb2tmd3VxeHVxe3dzfHl1fnp1g4B6h4R+h4N+iIR/ioaAiYV+hYB7lpWQk5ONkpCKk5KMlpSOlJGMkY6IkY+IjIqDh4Z/h4V/iYeAiYiBgoF7goKC1uL01OH3ydj0yNj1w9PytsbouMjqzNv4ydn2x9b1x9b2xNT1xtX1xNX1wNLzwNDxv8/vvczuusrtvs7vzNr1ytn1wdHwvtDxw9P0wdLzxdb1y9n3ydj2yNf2x9bzydj2v87uxdX0t8jnt8noscHgt8fkwtHswNDrwM/pwdDnv9Dppq+4dHBrcW5rcW1reHNwe3dzfHl0gX14hYF8hoJ8h4N9iIR+iIN9hIB7kpKNlJSOlZSOlpSOlJKMk5GLkI6HkI6HiYiBhYN8hYR9iIeAh4eAeHZwk5ac1uT+zNrzytr1yNn1wdHxt8fpt8jqxtf1wtPyxtb1x9b2x9X2yNf2xNT1wNHywNDxvc3vu8vuvc3uvMzuxNHvytjxw9PwwtLzxdX1wtLzxdXzy9r3ytn3ydj3ytj3zdv3zt35wdHxvc3rssLhrLzcucnowtPvwtHswNDqwdDpwNDqu8jXe3p3ZmNha2dldXFueHVwe3hzfnt2g396hYB7hoJ7iIR+ioV/hYF8lJSNmJiRmpqTlJONkpCKkI6IkI6HkY+IiomChIN8hYR9iIiAiIiBcW9ppq251OP/wtLwwtLxx9j2vs/vtMXor8Llw9Xzxtf1xdX0xtX1ytn3ydj3xNT0wNLywNHxvc7vu8vtvMztvs/vwM7rxdPmxNTwwtT0x9f2wtP0xtb0yNf1xtb1xNP0w9Pzx9b0ydn1v9Dvucrpr7/dp7jXvM3sw9Xxw9Lsw9Ltw9Lsw9Prw9LlhoiIa2Zjb2xqd3RveHVwendyf3x2gn55g395hIB6h4N9iYR9g355n5+YnZyUmZiRlJKNkpCKkY+Ij42HjYuEiomCiIeAiYmBioqBiomBdXRvucTW0N/9x9bzusvsusvtvs/vtcjppbjbr8Totcnsv9Dwxtf0zN33ydn3xNX0wtLzwNHxvM7uvs7vucnsvc7uxdPxydjzwdLww9T0xtb2xNT0x9j1x9f2xtX2wtLyv9Dwvs/vwNLxtMXkssPip7fUo7PTvM3sxtbzxNPuyNfxw9PrvMzjw9TqlJmea2dkcnBteXZyd3RwdXJvfHh0gHx3gn95hYF7hYF7hoJ7hH96oqKboJ6XnpyVlZOOkpCKkY+JjoyGjo2GjIqEioqCjI2EjIyEiomBfHx6wdDoytn4x9X0vs7utsbptsfqtMXpqLrepbvjvtHxxNXyzNz4y9v3yNf3xNT1w9LywtPyvM3twNHwvs7vtsjrytn0zt32wM/tv9Dxxtf3xdX1x9f1x9b1xtX1w9TzwNDwvc7vwNHxsMDfqbnYjJ27pLbWvM7tydn1wtHuwNDqu8vmucnhyNjxo6qzbGllc3BueHZyd3Rwc3BtenZxf3x3gX54hIB6hoJ8h4N8hH96m5qUm5mTnJmUlpONlJGLkY6IjoyFjYyFiomCiYmCioqDi4uFf312iYqLytr2xNPzxNPzvs7vt8fptMXor8DlpLXbtcnswNPzyNn2zdz4ytn3xdT0wNDwwtLxxNT0vs7uvs7vw9Pzucvtydfz0t/5wtDwusrtw9T1xdX1xdT0xdX1xNT0xNX0wNLxvM3uu8zutcXks8PgobLPn7LSs8Tou8vsucnou8znvs7puMfiydjysbrGb21qc3Bte3h1endzd3RwfHhzf3t2gH14hH96h4F8hoJ7hH55j46JkI6JlJGLmJWPm5iRlJGLjoyGjYyFiomCiYiCiYmDiIeDcG1pkpeezN36wM/ww9HywNDxt8jqs8TnrL3ina7VtMjru8/xw9b1ydr4xtX1u8zuucvswNHwxdX0w9PyusrswdLyucvtx9bzytj2vcztvs7wxNX1xdX1wtLzxNT1xNT0wtPzwNDxvMzvtsbpssLftMXfpbbRk6XIr8DotMXnv8/uusrnwtHstsThzNr0uMLPcXBvdHFtend0fXp2fHl1fXp1gX13gn55hIB6hoF7hoF7gXx3mJaQmJaQk5GLko+KlpONk5CKjoyGjo2GjIuEjIuEjo2GjIuHcW9qp7G9ydn5vMztw9Hyvc3vusvts8Tnr7/lkaDDo7fbtczwt8zwuczwu83wssTqu8zuw9PyxNT0xtX1u8vtu8zvvc/wxtXyzdr2vs3tvs/xxdb3wdLzt8nsvM3wusvuucvuvs/yvMzvscHhscHcs8TfobPPjJ7Crb7mtcfpwdLwuMjmxNLutMPhzNryu8fWfX1+dHBsfnt4gH15gH56gX55g396hIB6hoJ7hoJ8h4J7gXt2joyHk5GKlpOMkY6IlJGKk5CKj42Gjo2GjIqEjIqEjYyGiomEdXRwu8jby9v4uMfqwtHyusvsuMvtssPmr8Dpk6C8lqS7r8fyr8XrsMTrt8rts8bqw9T0xNT1wtPzxNT0wNDxusrtusvtydf0zNn2vMvrvc7vwdP0vM7vscPosMLosMPot8ntv9D0t8jpqrvXrb/as8TgobDKeoikp7rjuMrsvM3rvc3rwM/rt8blydjtu8nagoSGdHBrgn97gH55gX56gn56hIB7hYF7hYJ8g4B6iIN9h4F7kY+JlZOMmpaPko+Il5SNkY6HjYuEj42Fi4qCi4mCi4qEgoF8enp6xtXty9v3usrrvs7wucrst8nsscToqsDph4+ken6JrMXwrsXstcvvuMvutsrsxNb1xNT1wdPywtPzwdLyvs7wucvtw9HuxNPuvs7uwNLzus7wuMvussTnuMrutcjruszwvs/zuMrqq73YqbvVs8bkl6Czam55p7zjtcfpuMnqw9Pyucnmvc3qwdHmvMvejZGVc29qgX55fnx3fnt2fHh0f3p1gn95g4B6hIB7iYR+hoB7mJaPnJmSnJmSl5SNk5CKkI2FjoyEi4mDi4mCioiCi4qDgH15gIOHzt76ytr1xNXxt8jrucrts8bptcfsobfdc3Z8aWZnpLrgssnxutDxtcrsus3vxNb1w9X0wtTzv9PxwNPyvs/xvM3vvs3pv87mxNXzw9X1v9Hzt8vtrsLkuczuwdL0wNL0uszuus3ursHdq7zXs8XieHyDZmdonbLVrcHnusvtwtLwucrnwdDru8rhvc3hl5ykeHRugoB6gX95f3x4e3dzeHRvgn54gn54g395h4F7hH55k5GLko+KkI2Hko+Jj4yGj42FjIqDhoR+iYeBioiCjYuFf3t3jZGa0+P/ydn1ydn1usvstcfrsMLmu8/0majDaGNfbWpnrcDft8/0vNLys8jrvM7ww9X0w9Xzw9X0v9LxvtDwwNLxuszsxNXxytj2v8/vw9T0w9T0vM/wssXnrL/hucvut8nttcjqvdDyscPgq7vWtMXig4mTVlJMjZmxr8Tsu8ztvc7sv8/sxNLruMfhvczlo623eHVwhoR9h4V+gH16d3Rwfnp0hoJ8hoJ9gn14g355gnx3k5GLlJGLjoqEi4iDjouFkI2GjouFiIV/hoR+iYeBj42If3t2mqCr0+T/w9LvxtXyxdPzsMLnsMLmt8vwkZy1ZmBbmJ6mwdj7utHzus/xs8jrvc/xwdPywdPyw9X0wdPyvdDvv9Lxu87ux9j0zNv3vMvsv9HxwtTzwdPyvM7wr8Hir8HkrsDkssTos8frrsHirb3YtsbkrrrSWlZQcnaBr8Totcjou87sxtTuxNHqtsTgvc3nrbjFenZyhYJ8hIJ9endze3l0hoN+h4N9h4J9hIB6hoF8gXt3ko+JkI2Hk5CKk5GKkI2HkY6IjoqEioiBiIaAioeCjouHfHdypKy50uP/yNfzxtXzxdPztsfprb/lsMLmfX6DbGZktcPdw9r9vdP0tszut8rtv9DzwNPzwNPyw9Tzw9T0vtDvwNLxus3ty9r10d/5vszsucrsxNb1v8/wwNHyt8nqr8Dis8Tos8XpscTpsMPnsMHet8bktcDYamdiZ2VlpLbYscXpvc7sydfwwtDrvczov87psr7NfXp3hoN+hoN/f3x4gH15g4B8hoJ9hoJ8hYF8iYWAgXx3iYeBjYqEl5SOmZaPk4+Jko+JjouFi4mDi4iDjImFjouHendyrbjJ0OH/xdTywdDwwdDww9PxrsDkp7faenl6cW1mjpWkw9n7vNLztcrtus3wv9DzwNPywdPywtPyxNTzwdLxw9X0vc/vx9byz934v87utcbowdLxv8/xwdDxv9HxssPkscHjtcbqs8fpscXnr8LguMfhgYWNW1hRaGdjnrDPssbrucroytjyvs7pv87rwdDrrbrKdHJwh4R+iIeBiIaBgn97gn56gH15hYJ9hYJ9ioWAhH96ko+IkpCJlZKLlZKKk5CKko+IkI6Hi4mEjYqFkI6JlJCLgoB7tcLUzt/9xtbywtHwvc3uvc7uusvvj5u3dHFucW5ngoaKwdj7u9DxtcrtvM/xwNPzwNPzwdPyxNTzxdTzw9TywtTyw9Tzytn00N74wNDvucrrucrqv9Dxvc3vu8ztt8jpscHhtsbotsfqs8bossXmssDZb25sZ2RcX1xWgoyaqr7gxtPuydfxw9LswtLtvs/os7/PgX98iYV/h4aAjYuHjIqFhoN+hIF9g4B8hIF8hYF8gnx4kpCJkY+IjoyFkpCJkY6Jj42HjoyGjIqEjoyGko+Jk5CKhIJ8t8PUzt/9xdXywdHwvM3suMnpwtX3ipOlcG5maWdfjZajxNr/ucvuus7wwdT0w9b1wtX0w9Tzw9TzxdTzxdTzwtTyw9Tzydj0xtbzucrqu8ztvc7uu8zsvc7vt8nqucrrtcXms8LiuMjqt8jptMbmucrmgoWLbGtgZmVbaGtwsMLizdr0ydfyxdXvw9Puvs/ot8TVfn59g4F5hoV/hoWBh4aBiIWBhoR/g4F8hIJ9hoN+g356j46IiYeBhoR+jYqFj42IjIuGjIqFj42IjoyGko+KlJGLhYR9usbXzt79xdXzwNHwvs/uusvpwNHzoa3Ec3Jsb21koq2/xtv+uMvtvdHyw9b1wtX1xNX0xtX0xdXzxNXzxdTzxNTzw9Tyx9bxyNbswtLvvc/vwNDwvs/vu83svtDvv9DxucrsssLgtsbluMnrtcXnu8zrkpiibGthbWxhb3J2wNDuzNr0xtXvyNbxx9Xxu8vjucbXe318f311hoV/gYB7hIN+h4WAhIJ9hoR/hYJ+hIJ9gX14hoR/ioiDioeCi4mEj46IjoyGkI6Jj4yHjouGko+Kl5WPiIaAu8jczNz8xNTyv9Dvv9DvucrqusvtsL/cb3BuaWVdqrfNw9f6uc3uwdT0xNf2w9X1w9X0xtXzx9XzxNXzxtTzxtX0xdXzxtXvxtXoxNTwwdPxwdPxvs/vu83tu8zsvM3tvtDwtsfmssPhuMnot8jovM3unKSya2lgZmNbf4eTyNj2zNryxtXwytjyxdTvucriuMXVfn97gX94g4J9goF8g4J9hYWAhYN+hoN+hoR/g4B7f3t3jIqFkI6Jk5GLlJKMkI6JjIqFioeDjImEkI2Ik5CLlpKNjImEvMjcytv7xdXzwNDwv8/vvs7ttsfqtMPfcXFuamZfrLnNw9b5vdDww9b1xdf3v9HywtTzxdbzxtXzxdTzxtT0xNTzv9HvyNfy1OD4xtTwvs/vwdPxwdLwvc7uu8ztusvsvM3sucrqscLgtsfkucnpvM3uqbXIZ2VeV1RMfYSRzN36xtTuxdTvy9n0wtHsusrjuMXUeXp3g4B6hIJ+fHt3fn15g4J+gX97f314goB7hYJ9gn56jYuGjoyHj42IkY+Kj42IjYuHi4iEjImEkI6Il5SPmZWQjoqEt8TYx9r6xdX0wdHxv87vwNDvuMjouMnpf4CCZ2NbqbbKw9f5v9Hwx9j4xdb3vtDyw9T0x9bzxtb0xtX0xtT0wtPyvtDuxdTw0d32xtTwvs/vwdLwwdLwv9Dvvc7tucnrucrrucrptMTitsXjusvovc/vtMLbZmVhV1NLk52uy9v5x9XwzNn0ydfyv8/qvMzltcHOd3ZyhYF7hYR+e3t2f396hIN+hYN+hYN+goB8hYN+gHx4i4mEioiEioiDi4mFkY6Kj4yIj4yHjYqGkY+KlZGNmpWQjoqDtL/Qx9r6w9Pyw9Lyvc7uvc3tu8vrtcfqh4iMcGxouMjixNf4yNn2xtf2wtT0w9X1w9X1xtb1yNb0yNb1xtX0wdPxvM3rwtHuzdz3wtLuvc7twdLxwtPxv9Dvvs/uvM3ttsbptsbntcbitsbiu8znv9DuvczpbGxsW1dOqrjOyNn2ytjyy9r1xtXxwdDrvc7msLvHd3RvhoN8hYR+gH97e3t2gH56g4B8fXp2fnt3gX56fXl2iYeCiYiCh4WAhoR/jImFkI2IkY6JkI2IkY6IlZCMmZSPioaAs7vFzd37w9Pxw9Txv9DvusvrvM3tuMrthIeLcnJxxdf2xdf1w9X0wdPzw9b1w9X0w9X1xdX0yNb1yNb1xtX0wtPxvs/txdTw0N32xNPuvs7twtLywtLxvs/uu83ru8zsusrstcXotMXktsbiusvnvc7rwtPzdnl+W1lRsb/Wzt75ytj0ytj0x9bxv8/qv9Dpp6+5dXBqh4R9h4V/fX13d3ZxeXdyd3VxdnRvdnNvfXp2fHl2ioiDjIqEjIqFioiDiYaBj4yHkY+JkY6JkY6Ik46JmJONioZ+tb7K0+D7ztr0ydfzwdHwusvrucvrucrrf4CAe3x9xdf3vdDwv9Lyxdj2xNf1wdX0xdb2yNb2x9b1yNf1x9b1xNTzvs/uxtXw0+D3yNbwwdHww9Pyw9PzvtDuvM7su8vqusrru8rstsbotcbjuMnku8znv9HzkZqoTUtFuMbdzdz4ytnzydjzxdXwvc7pwdHpjI+ReXNrhoR8hYN9f314eXhzenhzfHp0enhye3l1fnt3enZzhoR+hoR/h4WAiIWAhoR+ioiCjYqEjImEjouFkY2Ik4+IiIV+usXVzNr1y9jwzNrzydjzxNPwvs7rwdLxkJOahYeJxdj3xtfzy9v3zd320OD4z973zd33ydj1x9b0yNf1yNf1xtXzwNHvxdTvy9v1wdLvwdLwwtPyw9PzvtDvucvqt8jousvrvM3tu8zruszpu8znucnkwtPznKW0X15bvc3qwdHxwdHuxNXxxNTwu8znvs7mk5igcm1mg4F6hoR9fXt2fn13goF7f313goB6fHp1enZyenZzhIJ9hIJ9hIJ9hoN9iYaAi4mDi4iCioaBjYqEkIyHkIuGiYR+ucPW0N351eH21+P21eD20970ztr00d33x9bxoa/Ivc7q2+n/3+n54uz93Of21eH0xtbxwtLxxtX0ydf2yNf1yNf0xdXyyNfyxtbswM/svM3txdX0xtb0wdLvwNHtwdHuw9Lvw9Lvw9PuxNTtxdLuw9Hrw9Pxn6i3m6Gvztz6z9r00d70z930ydfxvMvnwdHqnKOubWhhhYJ7iIZ/goB6g4F7f353f313hoR9gH14f3x2fnp3hYN9h4V/iIV/h4R+ioeBjYmDjIiCjIiCjoqEjoqFkIuGhn54sbjD2Of+1+P12OP32eP3zdny0973ztr0uMrrn6zDj46Pvcnfztzyu8vhx9f1t8vutsvtwtTyyNf1w9Tyydj2ydj0yNj0xdTxytjty9rxwNHvvM7tvM7twtLwwNDuwtHtw9Puy9nz1uH70dz30dz2y9fyyNbxnqWyucfk1N/53OT34ur43+f42OH4zdn0xtPrhYeJdW9nh4R9iYaAiYZ/g4F6f312gX94hYJ8g4B6hIF8gX15hYN8h4V+iIV+h4V+ioeAi4eBjIiCjIiBjYmCj4qFkouHhH14srrI1eb/1eH23+X21+Dz0Nrz1d71ydXvs8Xli4+VcWthOVRjNWWIEkVnZ4emu8/o3Oj91+T9xdX1vM3uuMnqwNHwv9Hww9Px0N34xtbzxNPwy9r1w9Twvc3tvs7tw9PvyNf0vMzpl6vIlarJY4aod46ejYqKe3p/ssPk0t732uP24Oj33+b41t/3zNfxy9fvio6ReHNrh4R9hYN8hIJ7g4F6hIF7gX14g4B6hIJ7hYJ8gn55hYN8h4V9iIZ+iYd/ioZ/ioZ/ioeAi4eBjoqDj4qEj4mDioJ9hH59rbS/1eL43+z/1+P72uX80N/6y9z7rb7blZKMam9vAC9JKVl7FlF0ADRVFEBbPGF7epm6n7XWvc3uwM/xu8vts8TloLfZo7jbobTUk6rLpLjbvMvmtMTer7/corXUdo+qMVl4ATxdHlB0FE1yL1lvU1dVenh4tMbm0dz13eX14ef22+L31d72zNfwyNPqmZ6oe3ZuioZ+hoN8hIJ7hoR9hoN9hIB6hIJ6hoR9h4R+gn15hIJ6hIJ6hoN7iIZ9ioZ/iod/i4eAjImBj4uEj4uEjYiBjIaAi4R8iIF7l5CNybCy08fT1s/c08nWyMHTl52tjoqBR1hgADRNFUdhG05vE1JyCzNNAC9MADdVBkJeKF16UXyZS3aTRGuMboieepGikqCqh5qkn624ZnqPVG+FFUNjHk1sCTtcADVXCUhqGlJ0IFBzAS1PLkVSfnt1s8np0+b/3uv+4e3/3Oj/1eH81OD8wszgcnBtgHt0h4R8hoN8hoN8hoR+hoR+hYN8hoR9iIZ+iYZ/hIB7gX94goB4hIJ6h4V9iYV+i4d/jIqBjYmBjoqDj4uEjoqDjYmBjoqCjIaAfnhxv4Bm45V74p+K4JmFx3lojW9mfHx2LEVSDkNdGUhhGUZgE0NcBzBJEEhmC0ZjBENgA0dnAkZnFVFxIVh3ztTW9vTs2tzU6Orh7u/oSGuAS26BCEZmGk1tI1N0EEBgAjlaBTZVATNRAC1OHDxReH11oZGU1rW418HJ08bSy8XWwcfaucPVl5ukdG9ohIF4hIJ6hIN7g4B6hIF7hoV+h4V9iYd/ioiAiod/h4N9gYB4g4F5hYJ6hoR7iIV9ioh/jImAi4d/jImBjoqCjYqCjImBjIiBjIZ+fnt3n31q45h76qeQ6aeR1oZxnnJmg4F7MU9fGUdjIExlIE9oGEZgEkBZHElkGEhjG01nKFp2MWF+L2KBLmGAlqWwsbi7naarqrO4m6evLlZxIEplC0ZlGEppFUVlBjZVAjVUAjdUATlXADlYCi9FYWllrX5s5ZuC4JuEzodzrGdXiXJrgn12dWxkgHtzgn93g4J6hYN7gX53hIN7iIZ+hoV9iomAi4mBioiAh4R9gH51gX52g4B4hYN6iIV8iod/i4iAi4eAi4iAjYqCjYmCi4eAi4aAioR8hH53iHlt15V266iM7K2Q5JZ5qHJhd318G0ZeIUxnJU5oI01oJk9qJE5pIEtlIk1nIExnHEhjHUhkIkxpHk9qOmF4OFx0R2R9S2l/OV5yFUJeF0JfBzxbBDtbAThXATlWBT1aBEBbBD9aBEFdBTNMX2VjzZSA56aQ3J2G0Ip0rXJggXNriYN8h4J7gX92goB3g4F6goB5g4F6hYR8hoV9hoV9iIV+ioh/ioh/hYJ7f312fnx1gH11hIJ5h4V8iYZ+i4iAjYmBjYqBjouCjoqCjYmBi4Z/ioV9joh/f3t1vYlx7KCB8LCT8KiJtndgP1ZiGEReKlBnKlBpLFJrK1FrK1BpKk9oJk1mKE5nKlBrKVBsJlBrJVBrJVFrIk1nHktnHktoIE9sGU1pFUtoDERiCUFfCUJfCkVfC0ZhCkVgCUJdDUVeCjxWPkhQvoh39bGW2Jh9xX5pnnFigHhwiYF3hYJ7g4F4hYN6g4F6goB5g4F5goB5hYR8h4V+iYZ/iYd/ioiAh4R9f311fnx0gX93goB4hIJ5iYV+jIiAjYmBj4yDj4uDj4uDj4qDjYiBjYmBkIqBhIB6on9s76B/8K6R/LSUuoZ0EzpPK1BlLVFkLVNpMFVsLlJsK1FpKE5mJExjJEphJUpiKk9nLVRuL1VxLFRyLlRyKU9sKVNuKFVyIE9sGEtnFEpjEkljEUpkEElkEEpkD0liEEZfFkZgGkhkCh41JjZHqIeB6KGGx35klXhrfXhwhn9zh4V9hYJ6hIF6goB4goB4goB4gYB4g4F7h4V+iYd/iYd/iomBi4iAgH92gYB3g4F4g4F4gn93hYJ7ioZ+jIiAjYmBjoqCjoqCjomCioZ/ioZ/jYiBi4Z/jHtt45999LOV/8CiYl5eFkBTMFJmMVNnMlNqMVRrLVJnKE9kJUxiIkpgI0thJkxkJk1kKFBnLFNsLFFsLFFrI0plGUZhF0VfFEFbE0FcFkVeGklhGkpiG0ljG0ljGUliGUhiGkhhFkhjN0xdY2RrbH+Oknt4m2tbjIN8gXx0h4F2h4V9hYN8g4F6fnx1enhzgYB4gYB4hYR8h4Z+iId/iId/ioiAh4R9gH93gYB4goF4hIJ6g4F5hoN7iYZ+i4h/jIiAjYiAjYiAjoqCjYmAiYR9ioV/kIqBg3tuxpZ1/7mRuZB8FDhGK1BcLlJhM1RmNVNoNFRoL1JlKlJjLFJlKE5hJU1gI0xhJE5jJ09lJU1jI0xiI01jFENYEEBXFEJaE0FZFEJYFENaF0ZeGklfHEphHUpgHktiHEthHEphFkZdHEVZx6OWk4qLS19pVWVodHl2kYyDioZ7iId/h4V9g4J6f352f352g4J6hYV8iYiAiIh/i4qBiomAioiAh4R9g4J5g4N6hIN6hIJ6hYN6hoR8h4V8iod+jIiAjIh/jYqBkIyDjoqBiYV9iYV+jYh/h4N6mYd245pxRkZEHkFSLVFdK1NeMlZjMlJjM1BmM1JnM1ZpM1dqL1VoLlVnLlZpK1NlKU5jJE1hHkpdG0leEEJWEUJXFURaFkRZFkVYGEdcGkleG0pfH01jH09iIFBiIlJkH05iHUtfBD1Vc29ut3tmWmVrSFxjVmNmm5aKjot/hYR9hoV8fX11fn53hod9hoV9h4d+iYmAiouBioqBiomBiomBiYZ/hYV7hoV8hoR7hYN6hYN7hIJ6hoN7i4h/i4h/jYmAj4yCjouCjoqBjIiAiod+iod+h4R6i4R4nXheJjg/KUVVMUpbMFBfK09dJkxYJklZIkVWI0ZaJkldJkldKExeK1BjK1BjLVNlLlRmJk5gH0dbFUNWFEJWF0VYGklbHEteIE9iIlFlIVFlH09iIE9jHk5hH09jIVBkHUxfDEBUGj9MlmBKRz5CRU5ZhoqElJCFj42CgYF6hIV8eXlyenpzhoZ9hoV9iIh/iIiAioqCioqBiomBioiBh4V+hYR7hYR7hIN6goF4hYN7hYN8hYN7iIV9i4h/jImAjYqAjoqBj4uCjYmAjYmAjYqBi4d+kop+eXNlGDE5JkJRLUVUMUlYKkZTIkhVIktWIUdUHUNTFTtMEjhKEjdJEjdJFjtNHEFTI0haIkhbIEZZHUJVHUJWHEVXG0VWGENUGERWGEVXGUdaGEZaGUdbG0hdG0leHEtfFUNYDTtLAC9BbE9ElIR5gYaAnJmNkY+Gj4+Gjo2Ei4uCg4R7goN6iId+iYh/iYh/ioqCjIyEi4uCiIeAioiBiIZ+hYR8hYR8hYR7g4F5hYR7h4R9hYN8hoN7iIV9ioZ+i4d/jYmAjIh/ioZ9iIV8iYV9iYV9i4d9i4h+KD5DHDhGLERTKEJQKEJRKUZVKUlYKk5dLlNgK1JfKlBfJktdIkdaHEFVGj9QFj1NFz1PG0FTFzxPFz1QG0BSH0RXHUJVHkRXH0dZIEhaIEhcHkhcHUlcIEdcHUVZDzhLCzFDAB4uTVRUmZOKiYiBjYuDjYuDjIqCjo2FiIiAiIiAgoJ7goF5iYh/ioqBioqCi4qCiId/h4Z/iIeAhYN9hoV9h4V9hoV8hYR8hIJ7hIF6hoN8iYZ+iYZ+ioZ+i4d+joqBj4uCjYp/joqBioZ9jId/i4h+mZWLT1xaES44KEJQKUNSJ0FSJ0FSJT5PID5NGz9LGEBNGT9PG0FSHkJUHkNTGUBOFDtKDzVFEzlJDzZFDTVCDzZEEzlKFDlMFjxOG0BTHUNVH0RXH0RYH0VYHUNWHEJVDDNFBCk6Ah4qX2hmioiBiYeAi4mDi4mBj46Ei4uCh4iAhoZ/hIN8hoV9i4uCiYmAioqBiomCiIiAi4qDiomChYR+hYR8hoV9hYR8hIN7hYN8hoN8hoN8iod/jIiAi4d/jIh/j4uCkY2DkI2Ck4+Dko6DkIyDk5CFnZqOb3VwECw1HjpFJD9MIj1LJD5NJT9NJkBOJ0NRIUNRG0FOFj1KDzhFCjJABi49BCw5Bis5CzE+DDM/DDRADzdDGD9NG0JSHENUH0VZIUdaIUdaIUZZHEFUGkBTGD9QCDA+AB8tJDo/jY2Fi4mCjYuDi4qCjIyDjo2Eh4iAiouCjIyCjIuCioqCi4uCi4qBhoV+g4N8h4d/iYiBiYiBioiBhoV8hoV9hYR9g4J7hYN8hYN8hoR9hoR9i4eAjIeAjYmAjYmAj4qAkIyCj4uAj4uBj4uBkI2DmJWLd3t0GTY8FzU8GDU9HThCHThDHDdBGTQ+GTZBGDRCFThEFjxJEzlHDzVDCjE/Bys5BSQwBS05CDI+CC88DDI/DzZEEDhFEzpIFTxMGD9OGUBPGD9PGD9PGkFSDDNBAicyABomT1tZjYyEiIeAiId/i4qChoZ9hod9hIV+g4N8i4uCjY2EjY2EiYmCh4eAg4N8gYF7iYiBiYiCh4aAh4V+iYh/iYmAh4d/h4Z+h4V9hYN7iIZ/jYqCjoqCj4uCj4uBjoqBjop/jYl/joqAkIyCj4yCjouCl5WKfIF5HzpBGDU9GjZAHDdCHDhDGzdBGTY+EjA6EC02FC86FTNAFDZDEjRCCys5BBgnAAMOAw8YBSMwCy48ETdEFj1JFj9KFD1JFD1IEzxHEztHFT5KGkRRETlHAig1ASQwBSIqam9oj46Hi4uDjYyEkZGHjY6EiYqAgYJ7gIF6iIiAjI2EjIyDiIiBiIeBh4eAhYV/ioqDioqDiYiCioiCi4qCiomBiYiAhoV+iYiAiYd/i4iBjYqDjYqBjYqBjoqBjYh/jYh/jomAjIh+j4yBjYqBi4h/mZWMiIqCJD5GGzhCGjY/GDU+GzZAHTlDHjtEITxFIj1IHzpFGTQ/EC85CigyAx0nAg0aAQUQAAILAhckByQwDS85FDZDFjpHGD9MHkRRHUNQG0JRHUVTFj5MBik3Byg0AB4pFi4zdXZuhYV/iYiBiomCj5CGi4yDhoZ+gYF6g4N8iIeAiYmBh4d/hIR9iYiBioqDiIiCjIyFjYyFjIuEiIaAiomCiomCiIeAhoR9iId/i4mCioeAi4iBioeAjYqBjIh/h4N7jYh/jomAjYl+j4uBi4d+ioZ+kIyEmpWNQ1ZVFTU7HTlAFzQ8FDE4GDQ7FTE5DCgwCSUsBiQqBiMpBiMqBSEoAxslAhAcAgkUAQUQBBomCicyDCo1ES06FDVDGDtJFz1KEzxJGEFPGTxMDCo7Cyg3CSUuABogNEVFhoR8fXx3gYB6h4V9ioqBhIR8g4J6goF7hIR8hoV+h4Z/iYiBiIeAiYmCioqEjIyFjIuEiomDiomChYN9i4uDiomCiYiBh4eAiomBi4mCjIqDj42Fi4iAjoqCj4uCioZ9j4qBkIuCj4uAj4uBjIh+jYh/i4eAl5GKdHdxDSwvFjM2FDI2FDI2EjA1DyszCyguCyguCiguCiguCCYtBSMrAhgiAQ4ZAQYRAQIKAxQgCycyDis1Dys2Ei45FTE9HT9MI0ZTH0BNEC05DCg0CCUsBiInABgeW2VhkI2GgoJ8iIeBh4d/hoZ9hIR7hYV9goJ7iIh/jIyEjIqDjIuEi4qEiYmCiIeCiYiDjIuEjIyEjIqEh4Z/jo+GjY2GjIuFiYmCioiCjIqDjImCh4V+ioZ/jYmAj4uCj4uCjomAj4mAkIqAj4qAjId+i4d+iYV9i4h/lJCHKUA/CystEzEzEzEzFDI1DisvDCkuCictCictCictCSYsBCAmAhQcAQkUAQMKHBsbAxIcCCMtDSozES03FTA7FDA7FC86GzRAFTA7DSkzCSUtBSInBSEnBiEnY2hkfnx0fn14hoV+hYR7hoZ9goJ5goJ6h4d+hoZ+i4qCi4qCi4qEi4qEiIeBi4qEjIuGj46Hjo2GjIqDhoR+k5OLkZGJjo6GjYyFi4qDjIqDi4mCh4V+i4iAjIiAjomBj4uCkIuBjYh+joh+kIuAjol/i4d9iYR7iYV9l5KFSFVPCigsFTI0EzAzES4wCykrDCkvCigtCSYrCCUsBiMqBR8lAxMcAQcRBQcMWlpXAxAYBiApDisxEi42Ei04Ey86FTE8FTA7Ey85CygwByQqBiMpBCAnDCMpZWhjd3Zvf353hYR8hIN6fn12f352hIR8ioqBioqBjIuDjIyEiYiBiIeBioiDjIuFj46IkZCIkI+HjYuEi4iBjIqDjoyEjoyEjYqEiYaAi4iBiIZ/h4N8iIN8h4J7iYR8jIV9iYN6i4R6iYF3h4B3ioR5iIB3hH51hoF5jYl8Vl9YDCgsEi8xDy0vDiktDSgsCScsCSYsCSYsByQqBCInBBwjAxEbAAEKEBEVh4iFBxAWAxsjDSoxES42FC84FTE7FDA7FTE7DysyCCQrBiIoBCAmAx0lCx0iZGRfd3ZwfHp0goB4f310endufXtygX93iIZ9jYuAiYZ+hIF5hYJ5hYN8jYmCiYaAi4mBjouCjIqBiod/ioV9';

export default function RocketPhoto({ src, alt }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !img || !canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Decode pre-sampled photo colours (72x96 grid).
    const bin = atob(PHOTO_COLORS_B64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

    // Random point inside a paper-dart shape (two wing triangles), nose right.
    const planePoint = () => {
      const nose = [1, 0.42];
      const topTail = [0.02, 0.02];
      const fold = [0.42, 0.6];
      const botTail = [0.16, 0.98];
      const tri = Math.random() < 0.55 ? [nose, topTail, fold] : [nose, fold, botTail];
      let r1 = Math.random();
      let r2 = Math.random();
      if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }
      return [
        tri[0][0] + r1 * (tri[1][0] - tri[0][0]) + r2 * (tri[2][0] - tri[0][0]),
        tri[0][1] + r1 * (tri[1][1] - tri[0][1]) + r2 * (tri[2][1] - tri[0][1]),
      ];
    };

    const particles = [];
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const i = (row * COLS + col) * 3;
        const u = (col + 0.5) / COLS;
        const v = (row + 0.5) / ROWS;
        particles.push({
          u,
          v,
          color: `rgb(${bytes[i]},${bytes[i + 1]},${bytes[i + 2]})`,
          scatterX: (Math.random() - 0.5) * 380 + (u - 0.5) * 280,
          scatterY: -50 - Math.random() * 230 + (v - 0.5) * 170,
          target: planePoint(),
          phase: Math.random() * Math.PI * 2,
          delay: Math.random() * 0.14,
        });
      }
    }

    let raf = 0;
    let smoothY = window.scrollY;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    const clamp01 = (x) => Math.min(1, Math.max(0, x));
    const easeOut = (x) => 1 - Math.pow(1 - x, 3);
    const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    const lerp = (a, b, t) => a + (b - a) * t;

    // The rocket's path down the page: a gentle S-curve across the screen.
    const pathAt = (t, vw, vh) => [
      vw * (0.5 + 0.3 * Math.sin(t * Math.PI * 2.6 - 0.6)),
      vh * (0.6 + 0.07 * Math.sin(t * Math.PI * 5.2)),
    ];

    const draw = (time) => {
      raf = requestAnimationFrame(draw);
      smoothY += (window.scrollY - smoothY) * 0.12;
      if (Math.abs(window.scrollY - smoothY) < 0.05) smoothY = window.scrollY;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const formP = reduced ? 0 : clamp01(smoothY / 520);
      const travelRange = Math.max(1, docH - vh - 520);
      const travelP = reduced ? 0 : clamp01((smoothY - 520) / travelRange);
      const endAlpha = 1 - clamp01((travelP - 0.94) / 0.06);

      img.style.opacity = reduced
        ? String(1 - clamp01(window.scrollY / 450))
        : String(1 - clamp01(formP / 0.06));

      if (formP <= 0.001 || endAlpha <= 0.01) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = 'none';
        return;
      }
      canvas.style.display = 'block';

      // Photo box + object-cover mapping, so dust starts where the photo is.
      const rect = wrap.getBoundingClientRect();
      const natW = img.naturalWidth || 864;
      const natH = img.naturalHeight || 1152;
      const scale = Math.max(rect.width / natW, rect.height / natH);
      const dispW = natW * scale;
      const dispH = natH * scale;
      const offX = rect.left + (rect.width - dispW) / 2;
      const offY = rect.top; // object-top
      const homeSpacing = dispW / COLS;

      // Rocket centre and heading.
      const start = pathAt(0, vw, vh);
      let centerX;
      let centerY;
      let heading;
      if (travelP > 0) {
        const pos = pathAt(travelP, vw, vh);
        const ahead = pathAt(Math.min(1, travelP + 0.004), vw, vh);
        const behind = pathAt(Math.max(0, travelP - 0.004), vw, vh);
        centerX = pos[0];
        centerY = pos[1];
        const journeyHeading = Math.atan2(0.5 + Math.abs(ahead[1] - behind[1]) / vw, (ahead[0] - behind[0]) / vw);
        heading = lerp(0.66, journeyHeading, clamp01(travelP * 6));
      } else {
        const t = easeInOut(formP);
        centerX = lerp(rect.left + rect.width / 2, start[0], t);
        centerY = lerp(rect.top + rect.height * 0.42, start[1], t);
        heading = 0.66;
      }
      const rocketScale = (0.75 + 0.25 * formP) * (1 - 0.3 * clamp01((travelP - 0.94) / 0.06));
      const rocketW = Math.min(vw * 0.46, 500) * rocketScale;
      const rocketH = rocketW * 0.78;
      const cosH = Math.cos(heading);
      const sinH = Math.sin(heading);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      for (const pt of particles) {
        const local = clamp01((formP - pt.delay) / (1 - pt.delay));
        const s = easeOut(clamp01(local / 0.45));
        const f = easeInOut(clamp01((local - 0.4) / 0.5));
        const dust = s * (1 - f);

        const homeX = offX + pt.u * dispW;
        const homeY = offY + pt.v * dispH;
        const wiggleX = Math.sin(time * 0.0018 + pt.phase) * (7 * dust + 1.2 * f);
        const wiggleY = Math.cos(time * 0.0015 + pt.phase * 1.7) * (7 * dust + 1.2 * f);
        const scatX = homeX + pt.scatterX * s + wiggleX;
        const scatY = homeY + pt.scatterY * s + wiggleY;

        const dx = (pt.target[0] - 0.5) * rocketW;
        const dy = (pt.target[1] - 0.5) * rocketH;
        const targX = centerX + dx * cosH - dy * sinH;
        const targY = centerY + dx * sinH + dy * cosH;

        const x = lerp(scatX, targX, f);
        const y = lerp(scatY, targY, f);
        const size = lerp(lerp(homeSpacing + 0.4, 3.1, s), 2.7, f);
        const flicker = 0.75 + 0.25 * Math.sin(time * 0.004 + pt.phase);
        ctx.globalAlpha = endAlpha * (1 - 0.35 * dust) * lerp(1, flicker, dust);
        ctx.fillStyle = pt.color;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-30 pointer-events-none"
        style={{ display: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
