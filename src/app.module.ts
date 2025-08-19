import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthController } from "./auth/auth.controller";
import { AuthService } from "./auth/services/auth.service";
import { FirebaseAdminService } from "libs/common/services/firebase.service";
import { FirebaseAuthAdapter } from "libs/common/adapters/firebase/firebase-auth.adapter";
import { ChatGPTAdapter } from 'libs/common/adapters/ai/chatgpt.adapter';
import { CrimeService } from './crime/services/crime.service';
import { CrimeController } from './crime/crime.controller';
import { LoanController } from './loan/loan.controller';
import { LoanService } from './loan/services/loan.service';
import { DefaultDatabaseConfiguration } from 'libs/common/configuration/database.configurations';
import { GeocodingAdapter } from 'libs/common/adapters/geocoding/osrm.adapter'
import { CrimeAdapter } from 'libs/common/adapters/crime/crime.adapter'
import { LoanEntity } from "libs/data-layer/entities/typeorm/loan.entity";
import { RuleEntity } from "libs/data-layer/entities/typeorm/rule.entity";
import { LoanRepository } from "libs/data-layer/repositories/typeorm/loan.repository";
import { RuleRepository } from "libs/data-layer/repositories/typeorm/rule.repository";
import { RuleController } from "./rule/rule.controller";
import { RuleService } from "./rule/services/rule.service";
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
      ConfigModule.forRoot({
          isGlobal: true,
          ignoreEnvFile: false,
          ignoreEnvVars: false,
      }),
    DefaultDatabaseConfiguration(),
    TypeOrmModule.forFeature([LoanEntity, RuleEntity]),
  ],
  controllers: [AuthController, CrimeController, LoanController, RuleController],
  providers: [
      FirebaseAdminService,
      FirebaseAuthAdapter,
      RuleService,
      ChatGPTAdapter,
      GeocodingAdapter,
      CrimeAdapter,
      CrimeService,
      LoanService,
      AuthService,
      LoanRepository,
      RuleRepository,
  ],
})

export class AppModule {}
