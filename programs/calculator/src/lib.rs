use anchor_lang::prelude::*;

declare_id!("85PZCEKBSjHA9LKw7uL89KKwzhPLkmuiKU1h6YR5GPz8");

#[program]
pub mod calculator {
    use super::*;

    pub fn initialize(ctx:Context<Initialize>,init_value:u32) -> Result<()> {
        ctx.accounts.account.num=init_value;
        Ok(())
    }

    pub fn double(ctx:Context<Double>) -> Result<()> {
        ctx.accounts.account.num=ctx.accounts.account.num*2;
        Ok(())
    }

    pub fn add(ctx:Context<Add>,num:u32) -> Result<()> {
        ctx.accounts.account.num+=num;
        Ok(())
    }

}


#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer=user,
        space=8+4
    )]
    pub account:Account<'info,Data>,
    pub system_program:Program<'info,System>,

    #[account(mut)]
    pub user:Signer<'info>
}

#[derive(Accounts)]
pub struct Double<'info> {
    #[account(mut)]
    pub account:Account<'info,Data>,

    #[account(mut)]
    pub user:Signer<'info>
}

#[derive(Accounts)]
pub struct Add<'info> {
    #[account(mut)]
    pub account:Account<'info,Data>,

    #[account(mut)]
    pub user:Signer<'info>
}


#[account]
pub struct Data {
    pub num:u32
} 