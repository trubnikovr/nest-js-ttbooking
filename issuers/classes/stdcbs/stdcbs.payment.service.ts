import { Injectable } from '@nestjs/common';
import { SelectFopCommand } from './commands/select-fop/select-fop.command';
import { IssueTicketsCommand } from './commands/issue-tickets/issue-tickets.command';
import { PayDepositCommand } from './commands/pay-deposit/pay-deposit.command';
import { SelectFopQueryDto } from './commands/select-fop/select-fop.query.dto';
import { IssueTicketsQueryDto } from './commands/issue-tickets/issue-tickets.query.dto';
import { PayDepositQueryDto } from './commands/pay-deposit/pay-deposit.query.dto';

@Injectable()
export class StdcbsPaymentService {
  constructor(
    private readonly selectFOPCommand: SelectFopCommand,
    private readonly issueTicketsCommand: IssueTicketsCommand,
    private readonly payDepositCommand: PayDepositCommand,
  ) {}

  /**
   * Выбор метода платежа
   *
   * Запрос выставляет форму платежа. Совершается перед запросом
   * ISSUETICKETS. Пока чисто служебный, впоследствии может
   * быть расширен.
   *
   * @param query
   */
  async selectFOP(query: SelectFopQueryDto) {
    return await this.selectFOPCommand.execute(query);
  }


  /**
   * Выписка билетов
   * @param query
   */
  async issueTickets(query: IssueTicketsQueryDto) {
    return await this.issueTicketsCommand.execute(query);
  }


  /**
   * Оплатить с депозита
   *
   * Выписать билеты, оплатив их со счёта на удалённом сервере.
   * Комбинирует в себе SELECTFOP и ISSUETICKETS. В случае
   * отсутствия средств на балансе вернёт ошибку.
   *
   * @param query
   */
  async payDeposit(query: PayDepositQueryDto) {
    return await this.payDepositCommand.execute(query);
  }
}