import { Component,inject,OnInit } from '@angular/core';
import {  RouterOutlet } from '@angular/router';
import { MegaMenuItem } from 'primeng/api';

import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { AvatarModule } from 'primeng/avatar';
import { RippleModule } from 'primeng/ripple'; // Optional if you're using pRipple

import { MenubarModule } from 'primeng/menubar';
import { BadgeModule } from 'primeng/badge';
import { Router } from '@angular/router';



@Component({
  standalone:true,
  selector: 'app-layout',
  imports: [RouterOutlet,ButtonModule,CommonModule,AvatarModule,RippleModule,MenubarModule,BadgeModule],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout implements OnInit {
    
 items: MegaMenuItem[] | undefined;
   private router=inject (Router)
    ngOnInit() {
        this.items = [
            {
                label: 'ELMS',
                root: true,
                command: ()=>{
                  this.router.navigate(['/'])
                }
            },   
            
            {
                label: 'Employee',
                root: true,
                command:()=>{
                    this.router.navigate(['/employee'])
                }
            },
            {
                label: 'Leave Management',
                root: true,
                command:()=>{
                    this.router.navigate(['/leaves'])
                }
            },
            {
                label: 'Reports',
                root: true
            }
        ];
    }

    logoff(){
        localStorage.removeItem("leaveUser");
        this.router.navigateByUrl("/login");
    }
}