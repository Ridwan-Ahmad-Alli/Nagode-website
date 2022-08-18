import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServerReequestService } from 'src/app/services/server-reequest.service';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.css']
})
export class PostDetailComponent implements OnInit {

  constructor(private route: ActivatedRoute, private api: ServerReequestService) { }

  ngOnInit(): void {
    this.loadPost()
  }

  detail: any;
  fetured: any;
  id: any;
  news = [
    
    {
      "title": "Nagode Industries Wins LASEPA Award 2022",
      "date": "April 8, 2022",
      "image": "a",
      "news": "Hearty Congratulations to our team at NAGODE Industries and the Warehouse team.This prestigious award was presented to us by the Lagos State Environmental Protection Agency. We are happy to be in the 2nd place amongst shortlisted candidates in the medium-scale category for improving storage practices"
    },
    {
      "title": "Annual 1 Day Techno-Commercial Seminar With Nagode Industires And Kemipex FZE",
      "date": "December 6, 2021",
      "image": "b",
      "news": "It was another great moment as Nagode Industries Limited in conjunction with her technical partner, Kemipex FZE (producers of Lubimax Additives) brought together her clients/customers under one roof for her annual 1 day Techno-Commercial Seminar.This year, the seminar took place at the prestigious Marriot Hotel at Joel Ogunike street in GRA, Ikeja, Lagos.As usually, the hall was packed filled with delegates from major lubricant company in Lagos. Delegates from the likes of Adova Plc, OVH (Oando Plc), Conoil down to even the newest blending plants like Bovas Group and Protrocam Trading were all present.Kemipex technical team were on hand to handle various topics that kept the delegates busy all through the seminar.Topics like Gas Oil additives, Lubimax ranges of polymers & their formulations and PIB (Polyisobutylene) introduction & applications where all handled.Our Group Executive Director (GED) Mr. Sandeep Kapoor was also present to give a vote of thanks to all delegates and Kemipex team for a great and successful seminar. He assured all delegates of Nagode’s support and availability of lubimax range of products at all times.There was also time for ‘Meet and Eat’ where delegates freely interacted with one another, Nagode and Kemipex’s team over lunch and drinks.In all, it was a great time as delegates went back home with new understanding of the latest technology in lubricant production and formulations."
    },
    {
      "title": "Afriglobal Group Identified In London Stock Exchange Group’s ‘Companies To Inspire Africa 2019’ Report",
      "date": "January 22, 2019",
      "image": "c",
      "news": "The London Stock Exchange Group, on Wednesday the 16th of January, launched the second edition of its ‘Companies to Inspire Africa’ report, with Nigeria having the single largest representation. Afriglobal Group ( Formerly Nagode group) a conglomerate with business interests in the chemicals distribution, Logistics and healthcare industries has been identified as one of London Stock Exchange Group’s Companies to Inspire Africa 2019. The report is a celebration of Africa’s and most dynamic growth businesses. With an impressing turnover of over USD150m per annum, Afriglobal group is one of the fastest growing business concerns in Nigeria.To be included in the list, companies needed to be privately held, and show an excellent rate of growth and potential to power African development. More detail on the methodology can be found in the report online at www.lseg.com/inspireafrica.The report was produced in partnership with African Development Bank Group, CDC Group, PWC and Asoko Insight who contributed their insight and expertise to select the featured companies.To find out more about Afriglobal Group, please visit our website www.afriglobalgroup.com."
    },
    {
      "title": "Free Medical Screening",
      "date": "May 22, 2018",
      "image": "d",
      "news": "Afriglobal Medicare Ltd in conjunction with Nagode Foundation has organized Free Medical Screening in the area of Diabetes, Hypertension and General Medical Examination. This is part of her annual Corporate Social Responsibility(CSR) activities tagged “Know Your Health Status” The screening, which held at the community town hall in Okokomaiko/Amukoko area in Lagos for all residents was meant to address the major health challenge we have in Nigeria where many people do not visit the hospital for medical checkups until they at the point of deaths. One of the beneficiaries interviewed the Baale(Chief) of the Afromedia community in Okokomaiko commended the effort of the Afriglobal Medicare and Nagode Foundation for bringing good health to them as many could not afford medical bills at various conventional health facilities. He also noted that by offering free medical treatments to members of the society, most deaths could be avoided.In his remarks, coordinator of the programme, Mr. Adebayo Popoola said he was impressed by the turnout of people to receive the free medical treatment as hundreds of people were screened. He also hinted that same will be replicated in different parts of the state, as a way of contributing to the well-being of the people."
    },
    {
      "title": "Birthday Celebration",
      "date": "May 8, 2018",
      "image": "e",
      "news": "Congratulations to our birthday Celebrants. Our Group CEO -Mr. Maneesh, and Mr. Saurabh. Wishing you long life and prosperity."
    },
    {
      "title": "ETHANOL",
      "date": "April 24, 2018",
      "image": "f",
      "news": "Ethanol is a clear, colorless liquid rapidly absorbed from the gastrointestinal tract and distributed throughout the body. It has bactericidal activity and is used often as a topical disinfectant. It is widely used as a solvent and preservative in pharmaceutical preparations as well as serving as the primary ingredient in ALCOHOLIC BEVERAGES. Ethanol is a clear, colorless liquid rapidly absorbed from the gastrointestinal tract and distributed throughout the body. It has bactericidal activity and is used often as a topical disinfectant. It is widely used as a solvent and preservative in pharmaceutical preparations as well as serving as the primary ingredient in alcoholic beverages. Indeed, ethanol has widespread use as a solvent of substances intended for human contact or consumption, including scents, flavorings, colorings, and medicines. Ethanol has a depressive effect on the central nervous system and because of its psychoactive effects, it is considered a drug. Ethanol has a complex mode of action and affects multiple systems in the brain, most notably it acts as an agonist to the GABA receptors. Need to buy ethanol for your manufacturing business? Check contact address on bio or send a message here"
    },
    {
      "title": "NAGODE FOUNDATION AT FSD TODAY",
      "date": "March 23, 2022",
      "image": "g",
      "news": "Hearty Congratulations to our team at NAGODE Industries and the Warehouse team.This prestigious award was presented to us by the Lagos State Environmental Protection Agency. We are happy to be in the 2nd place amongst shortlisted candidates in the medium-scale category for improving storage practices"
    },
    {
      "title": "World Water Day",
      "date": "March 22, 2018",
      "image": "h",
      "news": "Water is life, let’s make it easy to access #WorldWaterDay #Nagode"
    },
    {
      "title": "International Women’s Day",
      "date": "March 2018, 2018",
      "image": "i",
      "news": "Our Female staff, celebrating International Women’s Day in style. We made their day awesome. Cakes and drinks very plenty. Nagode Women rock!"
    },
    
  ]

  public loadPost(){
    const postId = this.route.snapshot.paramMap.get('id')
    this.id = Number(postId)
    this.detail = this.news[this.id]
    console.log(this.detail)
  }

}
